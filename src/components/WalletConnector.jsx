// import { useAccount, useConnect, useDisconnect, useSignMessage } from 'wagmi';
// import { useState, useEffect } from 'react';
// import './WalletConnector.css';

// export default function WalletConnector() {
//   const { connect, connectors, error } = useConnect();
//   const { address, isConnected } = useAccount();
//   const { disconnect } = useDisconnect();
//   const { signMessageAsync } = useSignMessage();

//   const [showModal, setShowModal] = useState(false); // Wallet select modal
//   const [hasSigned, setHasSigned] = useState(false); // Flag for signature done

//   const signInMessage = `Sign this message to authenticate.\n\n(You are approving login to the app.)`;

//   // When user selects a wallet to connect
//   const handleWalletSelect = async (connector) => {
//     await connect({ connector });
//     setShowModal(false);
//   };

//   // Use effect to trigger MetaMask signature on initial connection (only once per connect)
//   useEffect(() => {
//     // If just connected and haven't signed this session, prompt signature
//     if (isConnected && !hasSigned) {
//       (async () => {
//         try {
//           await signMessageAsync({ message: signInMessage });
//           setHasSigned(true);
//         } catch (err) {
//           // Optional: handle rejection or show UI feedback
//         }
//       })();
//     }
//     // Reset signature flag when disconnected
//     if (!isConnected && hasSigned) {
//       setHasSigned(false);
//     }
//   }, [isConnected, hasSigned, signMessageAsync]);

//   const getWalletIcon = (name) => {
//     const lower = name.toLowerCase();
//     if (lower.includes('metamask')) return '🦊';
//     if (lower.includes('coinbase')) return '💼';
//     if (lower.includes('walletconnect')) return '🔗';
//     if (lower.includes('brave')) return '🦁';
//     if (lower.includes('injected')) return '🧩';
//     return '💡';
//   };

//   return (
//     <div className="wallet-connector">
//       {/* If not connected, show Connect Wallet */}
//       {!isConnected && (
//         <>
//           <button className="connect-btn" onClick={() => setShowModal(true)}>
//             Connect Wallet
//           </button>
//           {showModal && (
//             <div className="modal-overlay" onClick={() => setShowModal(false)}>
//               <div className="modal" onClick={e => e.stopPropagation()}>
//                 <h3>Choose a Wallet</h3>
//                 {connectors.map(conn => (
//                   <button
//                     key={conn.id}
//                     className="wallet-option"
//                     onClick={() => handleWalletSelect(conn)}
//                   >
//                     <span className="wallet-icon">{getWalletIcon(conn.name)}</span>
//                     <span>{conn.name}</span>
//                   </button>
//                 ))}
//                 {error && <p className="error-text">{error.message}</p>}
//               </div>
//             </div>
//           )}
//         </>
//       )}

//       {/* After connect & signature, show wallet disconnect button */}
//       {isConnected && hasSigned && (
//         <div>
//           <button className="disconnect-btn" onClick={disconnect}>
//             {address.slice(0, 6)}...{address.slice(-4)}
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }



import { useAccount, useConnect, useDisconnect, useSignMessage } from 'wagmi';
import { useState, useEffect } from 'react';
import './WalletConnector.css';

// Firebase imports
import { db } from '../firebase'; // Adjust this path as per your setup
import { collection, doc, setDoc } from 'firebase/firestore';

export default function WalletConnector() {
  const { connect, connectors, error } = useConnect();
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { signMessageAsync } = useSignMessage();

  const [showModal, setShowModal] = useState(false); // Wallet select modal
  const [hasSigned, setHasSigned] = useState(false); // Signature completion flag
  const [isSaving, setIsSaving] = useState(false);   // Firestore save loading state

  const signInMessage = `Sign this message to authenticate.\n\n(You are approving login to the app.)`;

  // Function to save wallet address to Firestore
  const saveWalletToFirestore = async (walletAddress) => {
    setIsSaving(true);
    try {
      // Use wallet address as document ID, "users" as collection
      await setDoc(doc(collection(db, "users"), walletAddress), {
        wallet: walletAddress,
        createdAt: new Date(),
      });
    } catch (err) {
      console.error("Error saving wallet address to Firestore:", err);
    }
    setIsSaving(false);
  };

  // When user selects a wallet to connect
  const handleWalletSelect = async (connector) => {
    await connect({ connector });
    setShowModal(false);
  };

  // Trigger signature and Firestore save on new connect
  useEffect(() => {
    if (isConnected && !hasSigned && address) {
      (async () => {
        try {
          await signMessageAsync({ message: signInMessage });
          setHasSigned(true);
          await saveWalletToFirestore(address); // Save wallet on successful sign
        } catch (err) {
          console.error("Signature rejected or failed", err);
          // Optionally reset hasSigned to false if you want to allow retry
        }
      })();
    }
    // Reset state when disconnected
    if (!isConnected && hasSigned) {
      setHasSigned(false);
    }
  }, [isConnected, hasSigned, address, signMessageAsync]);

  const getWalletIcon = (name) => {
    const lower = name.toLowerCase();
    if (lower.includes('metamask')) return '🦊';
    if (lower.includes('coinbase')) return '💼';
    if (lower.includes('walletconnect')) return '🔗';
    if (lower.includes('brave')) return '🦁';
    if (lower.includes('injected')) return '🧩';
    return '💡';
  };

  return (
    <div className="wallet-connector">
      {!isConnected && (
        <>
          <button className="connect-btn" onClick={() => setShowModal(true)}>
            Connect Wallet
          </button>
          {showModal && (
            <div className="modal-overlay" onClick={() => setShowModal(false)}>
              <div className="modal" onClick={e => e.stopPropagation()}>
                <h3>Choose a Wallet</h3>
                {connectors.map(conn => (
                  <button
                    key={conn.id}
                    className="wallet-option"
                    onClick={() => handleWalletSelect(conn)}
                  >
                    <span className="wallet-icon">{getWalletIcon(conn.name)}</span>
                    <span>{conn.name}</span>
                  </button>
                ))}
                {error && <p className="error-text">{error.message}</p>}
              </div>
            </div>
          )}
        </>
      )}

      {isConnected && !hasSigned && (
        <div>
          {/* Optionally show spinner or message that signature is awaited */}
          <p>Awaiting signature in wallet...</p>
        </div>
      )}

      {isConnected && hasSigned && (
        <div>
          <button className="disconnect-btn" onClick={disconnect}>
            {address.slice(0, 6)}...{address.slice(-4)}
          </button>
          {isSaving && <p>Saving wallet info...</p>}
        </div>
      )}
    </div>
  );
}

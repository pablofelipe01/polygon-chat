import { useState } from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount, useSendTransaction } from "wagmi";
import { stringToHex } from "viem";

function App() {
  const { address, isConnected } = useAccount();
  const { sendTransactionAsync, isPending } = useSendTransaction();

  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSend = async () => {
    if (!recipient || !message.trim()) return;
    const text = message.trim();
    try {
      const hash = await sendTransactionAsync({
        to: recipient,
        value: 0n,
        data: stringToHex(text),
      });
      setMessages((prev) => [
        ...prev,
        { text, hash, timestamp: Date.now(), status: "sent" },
      ]);
      setMessage("");
    } catch {
      setMessages((prev) => [
        ...prev,
        { text, timestamp: Date.now(), status: "error" },
      ]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <ConnectButton />
      </div>

      {isConnected && (
        <div style={styles.chat}>
          <div style={styles.recipientBar}>
            <label>Para:</label>
            <input
              type="text"
              placeholder="0x..."
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              style={styles.recipientInput}
            />
          </div>

          <div style={styles.messageArea}>
            {messages.length === 0 && (
              <p style={styles.empty}>
                Los mensajes se envían como datos en transacciones on-chain (0
                POL).
              </p>
            )}
            {messages.map((msg, i) => (
              <div key={i} style={styles.bubble}>
                <div style={styles.bubbleText}>{msg.text}</div>
                <div style={styles.bubbleMeta}>
                  {new Date(msg.timestamp).toLocaleTimeString()}
                  {msg.status === "sent" && " ✓"}
                  {msg.status === "error" && " ✗ error"}
                </div>
                {msg.hash && (
                  <a
                    href={`https://polygonscan.com/tx/${msg.hash}`}
                    target="_blank"
                    rel="noreferrer"
                    style={styles.txLink}
                  >
                    ver tx
                  </a>
                )}
              </div>
            ))}
          </div>

          <div style={styles.inputBar}>
            <input
              type="text"
              placeholder="Escribe un mensaje..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isPending || !recipient}
              style={styles.messageInput}
            />
            <button
              onClick={handleSend}
              disabled={isPending || !recipient || !message.trim()}
              style={styles.sendBtn}
            >
              {isPending ? "..." : "Enviar"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 480,
    margin: "0 auto",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    fontFamily: "system-ui, sans-serif",
  },
  header: {
    padding: "1rem",
    borderBottom: "1px solid #eee",
    display: "flex",
    justifyContent: "center",
  },
  chat: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  recipientBar: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "0.75rem 1rem",
    borderBottom: "1px solid #eee",
    fontSize: 14,
  },
  recipientInput: {
    flex: 1,
    border: "none",
    outline: "none",
    fontSize: 14,
    fontFamily: "monospace",
  },
  messageArea: {
    flex: 1,
    overflowY: "auto",
    padding: "1rem",
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  empty: {
    color: "#999",
    textAlign: "center",
    marginTop: "2rem",
    fontSize: 14,
  },
  bubble: {
    alignSelf: "flex-end",
    background: "#0b93f6",
    color: "#fff",
    padding: "8px 12px",
    borderRadius: 16,
    borderBottomRightRadius: 4,
    maxWidth: "80%",
    wordBreak: "break-word",
  },
  bubbleText: {
    fontSize: 15,
  },
  bubbleMeta: {
    fontSize: 11,
    opacity: 0.7,
    marginTop: 4,
    textAlign: "right",
  },
  txLink: {
    fontSize: 11,
    color: "#d0e8ff",
    textAlign: "right",
    display: "block",
  },
  inputBar: {
    display: "flex",
    gap: 8,
    padding: "0.75rem 1rem",
    borderTop: "1px solid #eee",
  },
  messageInput: {
    flex: 1,
    padding: "0.5rem 0.75rem",
    borderRadius: 20,
    border: "1px solid #ddd",
    outline: "none",
    fontSize: 14,
  },
  sendBtn: {
    padding: "0.5rem 1.25rem",
    borderRadius: 20,
    border: "none",
    background: "#0b93f6",
    color: "#fff",
    cursor: "pointer",
    fontSize: 14,
  },
};

export default App;

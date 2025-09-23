import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  WagmiProvider,
  useConnectors,
  useAccount,
  useConnect,
  useDisconnect,
} from "wagmi";
import { config } from "../config";

const client = new QueryClient();

function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={client}>
        <ConnectWallet />
      </QueryClientProvider>
    </WagmiProvider>
  );
}

function ConnectWallet() {
  const { connect } = useConnect();
  const connectors = useConnectors();
  const { address } = useAccount();
  const { disconnect } = useDisconnect();

  if (address) {
    return (
      <div>
        connected with {address}
        <button onClick={() => disconnect()}>disconnect</button>
      </div>
    );
  }

  return (
    <div>
      {connectors.map((connector) => (
        <button onClick={() => connect({ connector: connector })}>
          connect with {connector.name}
        </button>
      ))}
    </div>
  );
}

export default App;

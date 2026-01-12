import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { formatUnits } from "viem";
import {
	useAccount,
	useConnect,
	useConnectors,
	useDisconnect,
	useReadContract,
	WagmiProvider,
} from "wagmi";
import { config } from "../config";
import { USDT_ADDRESS, USDT_DECIMALS } from "./constants";
import { AllowUSDT } from "./AllowUSDT";

const client = new QueryClient();

function App() {
	return (
		<WagmiProvider config={config}>
			<QueryClientProvider client={client}>
				<div className="min-h-screen bg-background">
					<main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-4 py-10">
						<header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
							<div className="space-y-1">
								<p className="text-sm font-medium text-muted-foreground">
									Ethereum mainnet
								</p>
								<h1 className="text-3xl font-semibold tracking-tight">
									ETH client dashboard
								</h1>
								<p className="text-sm text-muted-foreground">
									Shadcn + TailwindCSS are wired up — try the actions below.
								</p>
							</div>
							<ConnectWallet />
						</header>

						<div className="grid gap-4 md:grid-cols-2">
							<TotalSupply />
							<AllowUSDT />
						</div>

						<Account />
					</main>
				</div>
			</QueryClientProvider>
		</WagmiProvider>
	);
}

function TotalSupply() {
	const { address } = useAccount();
	const { data, isLoading, error } = useReadContract({
		address: USDT_ADDRESS,
		abi: [
			{
				constant: true,
				inputs: [
					{
						name: "_owner",
						type: "address",
					},
				],
				name: "balanceOf",
				outputs: [
					{
						name: "",
						type: "uint256",
					},
				],
				payable: false,
				stateMutability: "view",
				type: "function",
			},
		],
		functionName: "balanceOf",
		args: address ? [address] : undefined,
		query: {
			enabled: Boolean(address),
		},
	});

	const balance =
		data && typeof data === "bigint"
			? formatUnits(data, USDT_DECIMALS)
			: undefined;

	return (
		<div className="rounded-lg border bg-card/60 p-4 shadow-sm">
			<div className="space-y-1">
				<h2 className="text-lg font-semibold">USDT balance</h2>
				<p className="text-sm text-muted-foreground">
					Reads balance for the connected wallet.
				</p>
			</div>
			<div className="mt-4 text-sm text-muted-foreground">
				{!address && "Connect a wallet to load your balance."}
				{address && isLoading && "Loading..."}
				{address && error && `Error: ${error.message}`}
				{address && balance && (
					<p className="text-2xl font-semibold text-foreground">
						{balance} USDT
					</p>
				)}
			</div>
		</div>
	);
}

function Account() {
	const { address } = useAccount();

	return (
		<div className="rounded-lg border bg-card/60 p-4 shadow-sm">
			<h2 className="text-lg font-semibold">Account</h2>
			<p className="text-sm text-muted-foreground">
				{address
					? `${address} is connected`
					: "No wallet connected. Use the button above to connect."}
			</p>
		</div>
	);
}
function ConnectWallet() {
	const { connect } = useConnect();
	const connectors = useConnectors();
	const { address } = useAccount();
	const { disconnect } = useDisconnect();
	const shortAddress =
		address && address.length > 10
			? `${address.slice(0, 6)}...${address.slice(-4)}`
			: address;

	if (address) {
		return (
			<div className="flex items-center gap-3">
				<span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
					{shortAddress}
				</span>
				<button
					className="inline-flex h-10 items-center justify-center rounded-md bg-secondary px-4 text-sm font-medium text-secondary-foreground shadow-sm transition-colors hover:bg-secondary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
					onClick={() => disconnect()}
					type="button"
				>
					Disconnect
				</button>
			</div>
		);
	}

	return (
		<div className="flex flex-wrap gap-2">
			{connectors.map((connector) => (
				<button
					className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
					key={connector.id}
					onClick={() => connect({ connector: connector })}
					type="button"
				>
					Connect with {connector.name}
				</button>
			))}
		</div>
	);
}

export default App;

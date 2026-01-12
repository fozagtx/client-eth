import type { FormEvent } from "react";
import { SPENDER_ADDRESS, USDT_ADDRESS } from "./constants";
import { useWriteContract } from "wagmi";

export function AllowUSDT() {
	const { data, writeContract } = useWriteContract();

	async function submit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		const amount = formData.get("amount")?.toString() || "1";
		const parsedAmount = BigInt(amount);
		writeContract({
			address: USDT_ADDRESS,
			abi: [
				{
					constant: false,
					inputs: [
						{
							name: "_spender",
							type: "address",
						},
						{
							name: "_value",
							type: "uint256",
						},
					],
					name: "approve",
					outputs: [
						{
							name: "",
							type: "bool",
						},
					],
					payable: false,
					stateMutability: "nonpayable",
					type: "function",
				},
			],
			functionName: "approve",
			args: [SPENDER_ADDRESS, parsedAmount],
		});
	}

	return (
		<div className="rounded-lg border bg-card/60 p-4 shadow-sm">
			<div className="flex items-center justify-between gap-2">
				<div>
					<h2 className="text-lg font-semibold">Approve USDT</h2>
					<p className="text-sm text-muted-foreground">
						Allow the spender to move your USDT.
					</p>
				</div>
			</div>
			<form className="mt-4 space-y-3" onSubmit={submit}>
				<label className="space-y-1 text-sm font-medium text-foreground">
					<span className="text-xs uppercase text-muted-foreground">Amount</span>
					<input
						className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
						name="amount"
						placeholder="1"
						required
					/>
				</label>
				<button
					className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
					type="submit"
				>
					Approve
				</button>
				{data && (
					<div className="rounded-md bg-muted px-3 py-2 text-sm text-muted-foreground">
						Transaction Hash: {data}
					</div>
				)}
			</form>
		</div>
	);
}

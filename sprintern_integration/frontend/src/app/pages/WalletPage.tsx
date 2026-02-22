import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, Loader2,
    ArrowLeft, CreditCard, Clock, AlertCircle, CheckCircle2, XCircle
} from 'lucide-react';

// ── Types ─────────────────────────────────────────────────────────────────────

interface WalletData {
    balance: number;
}

interface Transaction {
    id: string;
    transactionType: string;
    amount: number;
    status: string;
    createdAt: string;
    description?: string;
}

interface WithdrawalRequest {
    id: string;
    amount: number;
    upiId: string;
    status: string;
    createdAt: string;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

const poppins: React.CSSProperties = { fontFamily: "'Poppins', sans-serif" };
const outfit: React.CSSProperties = { fontFamily: "'Outfit', sans-serif" };

const txTypeLabels: Record<string, string> = {
    referral_credit: 'Referral Bonus',
    enrollment_payment: 'Course Payment',
    withdrawal: 'Withdrawal',
    refund: 'Refund',
    admin_credit: 'Admin Credit',
};

// ── Component ─────────────────────────────────────────────────────────────────

const WalletPage = () => {
    const [balance, setBalance] = useState<number>(0);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Withdraw form
    const [upiId, setUpiId] = useState('');
    const [withdrawAmount, setWithdrawAmount] = useState('');
    const [withdrawing, setWithdrawing] = useState(false);
    const [withdrawMsg, setWithdrawMsg] = useState<string | null>(null);

    useEffect(() => {
        const fetchWallet = async () => {
            setLoading(true);
            try {
                // Fetch balance from referral stats (walletBalance is included there)
                const statsRes = await fetch('/api/referrals/stats', { credentials: 'include' });
                const statsJson = await statsRes.json().catch(() => ({}));

                if (statsRes.status === 401) {
                    setError('Please log in to view your wallet.');
                    return;
                }

                if (statsJson.success) {
                    setBalance(statsJson.data.stats.walletBalance);
                }

                // Fetch user profile for wallet info
                const profileRes = await fetch('/api/users/profile', { credentials: 'include' });
                const profileJson = await profileRes.json().catch(() => ({}));
                if (profileJson.success && profileJson.data?.user?.walletBalance !== undefined) {
                    setBalance(Number(profileJson.data.user.walletBalance));
                }
            } catch (err: any) {
                setError(err.message || 'Failed to load wallet');
            } finally {
                setLoading(false);
            }
        };
        fetchWallet();
    }, []);

    const handleWithdraw = async (e: React.FormEvent) => {
        e.preventDefault();
        setWithdrawing(true);
        setWithdrawMsg(null);

        try {
            const res = await fetch('/api/wallet/withdraw', {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    amount: parseFloat(withdrawAmount),
                    upiId,
                }),
            });

            const json = await res.json().catch(() => ({}));

            if (!res.ok) {
                throw new Error(json?.error?.message || 'Withdrawal failed');
            }

            setWithdrawMsg('Withdrawal request submitted! You\'ll receive the amount within 48 hours.');
            setUpiId('');
            setWithdrawAmount('');
            setBalance(prev => prev - parseFloat(withdrawAmount));
        } catch (err: any) {
            setWithdrawMsg(`Error: ${err.message}`);
        } finally {
            setWithdrawing(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-24">
                <Loader2 className="w-10 h-10 text-purple-600 animate-spin" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-24">
                <div className="flex flex-col items-center gap-4 text-center max-w-md">
                    <AlertCircle className="w-12 h-12 text-red-400" />
                    <p className="text-gray-500" style={poppins}>{error}</p>
                    <Link to="/" className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white" style={{ ...poppins, fontWeight: 600 }}>Back</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-16 px-6">
            <div className="max-w-4xl mx-auto">

                <Link to="/dashboard" className="inline-flex items-center gap-2 text-gray-500 hover:text-purple-600 text-sm mb-6" style={{ ...poppins, fontWeight: 500 }}>
                    <ArrowLeft className="w-4 h-4" /> My Learning
                </Link>

                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8" style={{ ...outfit, fontWeight: 800 }}>
                    My Wallet
                </h1>

                {/* Balance card */}
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white mb-8">
                    <p className="text-white/70 text-sm mb-1" style={poppins}>Available Balance</p>
                    <p className="text-4xl md:text-5xl" style={{ ...outfit, fontWeight: 800 }}>₹{balance.toFixed(2)}</p>
                    <p className="text-white/50 text-xs mt-2" style={poppins}>
                        Earned through referrals · Withdraw to UPI
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">

                    {/* Withdraw form */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2" style={{ ...outfit, fontWeight: 700 }}>
                            <ArrowUpRight className="w-5 h-5 text-purple-600" /> Withdraw Funds
                        </h2>

                        <form onSubmit={handleWithdraw} className="space-y-5">
                            <div>
                                <label className="block text-sm text-gray-700 mb-1.5" style={{ ...poppins, fontWeight: 600 }}>
                                    UPI ID
                                </label>
                                <input
                                    type="text"
                                    value={upiId}
                                    onChange={e => setUpiId(e.target.value)}
                                    required
                                    placeholder="yourname@upi"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-sm"
                                    style={poppins}
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-700 mb-1.5" style={{ ...poppins, fontWeight: 600 }}>
                                    Amount (₹)
                                </label>
                                <input
                                    type="number"
                                    value={withdrawAmount}
                                    onChange={e => setWithdrawAmount(e.target.value)}
                                    required
                                    min="1"
                                    max={balance}
                                    placeholder="Enter amount"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-sm"
                                    style={poppins}
                                />
                            </div>

                            {withdrawMsg && (
                                <div className={`px-4 py-3 rounded-xl text-sm ${withdrawMsg.startsWith('Error') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-700'
                                    }`} style={poppins}>
                                    {withdrawMsg}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={withdrawing || balance <= 0}
                                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
                                style={{ ...poppins, fontWeight: 600 }}
                            >
                                {withdrawing ? (
                                    <><Loader2 className="w-4 h-4 animate-spin" /> Processing…</>
                                ) : (
                                    <><CreditCard className="w-4 h-4" /> Withdraw to UPI</>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Info card */}
                    <div className="space-y-6">
                        <div className="bg-purple-50 rounded-2xl p-6">
                            <h3 className="text-sm font-bold text-purple-900 mb-3" style={{ ...outfit, fontWeight: 700 }}>
                                How it works
                            </h3>
                            <ul className="space-y-2.5 text-sm text-purple-700" style={poppins}>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                    Earn ₹50 for each successful referral
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                    Credits are added automatically when your friend enrolls
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                    Minimum withdrawal: ₹100
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                    Withdrawals processed within 48 hours
                                </li>
                            </ul>
                        </div>

                        <Link
                            to="/referrals"
                            className="block bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-gray-900" style={poppins}>Earn more credits</p>
                                    <p className="text-xs text-gray-500 mt-0.5" style={poppins}>Share your referral code with friends</p>
                                </div>
                                <ArrowUpRight className="w-5 h-5 text-purple-600" />
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WalletPage;

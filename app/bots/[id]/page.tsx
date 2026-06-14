import { Container, Button, GlassmorphicCard, Badge } from '@/components/Common';
import { TRADING_BOTS } from '@/lib/constants';
import { formatCurrency } from '@/lib/utils';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export function generateStaticParams() {
  return TRADING_BOTS.map((bot) => ({ id: bot.id }));
}

export default async function BotDetailsPage(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;
  const bot = TRADING_BOTS.find((b) => b.id === id);

  if (!bot) {
    return (
      <section className="min-h-screen trading-bg py-20">
        <Container>
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold text-foreground">Bot Not Found</h1>
            <Link href="/bots">
              <Button variant="primary">Back to Bots</Button>
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  const getRiskColor = (level: string): 'success' | 'warning' | 'danger' => {
    switch (level) {
      case 'Low':
        return 'success';
      case 'Medium':
        return 'warning';
      case 'High':
        return 'danger';
      default:
        return 'success';
    }
  };

  return (
    <section className="min-h-screen trading-bg py-20">
      <Container>
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/bots"
            className="mb-6 inline-flex items-center gap-2 text-accent-green hover:text-accent-green/80 transition-colors"
          >
            <ArrowLeft size={20} /> Back to Bots
          </Link>

          <h1 className="mb-4 text-5xl font-bold text-foreground">{bot.name}</h1>
          <p className="text-xl text-muted">{bot.description}</p>
        </div>

        {/* Grid Layout */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Strategy Overview */}
            <div>
              <GlassmorphicCard className="p-8">
                <h2 className="mb-6 text-2xl font-bold text-foreground">Strategy Overview</h2>
                <div className="space-y-4">
                  <div className="rounded-lg robotic-panel p-4">
                    <p className="text-sm text-muted uppercase mb-2">Strategy Type</p>
                    <p className="text-xl font-semibold text-accent-green">{bot.strategyType}</p>
                  </div>
                  <div className="rounded-lg robotic-panel p-4">
                    <p className="text-sm text-muted uppercase mb-2">Supported Pairs</p>
                    <p className="text-lg font-semibold text-foreground">{bot.pairsSupported.join(', ')}</p>
                  </div>
                </div>
              </GlassmorphicCard>
            </div>

            {/* Performance Metrics */}
            <div>
              <GlassmorphicCard className="p-8">
                <h2 className="mb-6 text-2xl font-bold text-foreground">Performance Dashboard</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg bg-accent-green/10 p-6 border border-accent-green/30">
                    <p className="text-sm text-muted mb-2">Today&apos;s PNL</p>
                    <p className="text-3xl font-bold text-accent-green">+$245.50</p>
                  </div>
                  <div className="rounded-lg bg-accent-green/10 p-6 border border-accent-green/30">
                    <p className="text-sm text-muted mb-2">Weekly PNL</p>
                    <p className="text-3xl font-bold text-accent-green">+$1,850.75</p>
                  </div>
                  <div className="rounded-lg bg-accent-green/10 p-6 border border-accent-green/30">
                    <p className="text-sm text-muted mb-2">Monthly PNL</p>
                    <p className="text-3xl font-bold text-accent-green">+$5,240.00</p>
                  </div>
                  <div className="rounded-lg bg-accent-green/10 p-6 border border-accent-green/30">
                    <p className="text-sm text-muted mb-2">Net Profit</p>
                    <p className="text-3xl font-bold text-accent-green">+$18,500</p>
                  </div>
                </div>
              </GlassmorphicCard>
            </div>

            {/* Trade Statistics */}
            <div>
              <GlassmorphicCard className="p-8">
                <h2 className="mb-6 text-2xl font-bold text-foreground">Trade Statistics</h2>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-lg robotic-panel p-4">
                    <p className="text-sm text-muted uppercase mb-3">Win Rate</p>
                    <p className="text-2xl font-bold text-accent-green">72%</p>
                    <div className="mt-2 h-2 rounded-full bg-subtle overflow-hidden">
                      <div className="h-full w-[72%] bg-accent-green" />
                    </div>
                  </div>
                  <div className="rounded-lg robotic-panel p-4">
                    <p className="text-sm text-muted uppercase mb-3">Profit Factor</p>
                    <p className="text-2xl font-bold text-accent-green">2.45</p>
                  </div>
                  <div className="rounded-lg robotic-panel p-4">
                    <p className="text-sm text-muted uppercase mb-3">Max Drawdown</p>
                    <p className="text-2xl font-bold text-accent-red">8.5%</p>
                  </div>
                </div>
              </GlassmorphicCard>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Key Info Card */}
            <div>
              <GlassmorphicCard className="p-8 sticky top-28">
                <h3 className="mb-6 text-xl font-bold text-foreground">Key Information</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted uppercase mb-2">Risk Level</p>
                    <Badge variant={getRiskColor(bot.riskLevel)}>
                      {bot.riskLevel}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted uppercase mb-2">Minimum Capital</p>
                    <p className="text-2xl font-bold text-accent-green">
                      {formatCurrency(bot.minimumCapital)}
                    </p>
                  </div>
                  <div className="rounded-lg robotic-panel p-4 my-4">
                    <p className="text-sm text-muted">Status: <span className="text-accent-green font-semibold">Active</span></p>
                  </div>
                  <Button variant="primary" size="lg" className="w-full">
                    Get Started
                  </Button>
                  <Button variant="secondary" size="lg" className="w-full">
                    Learn More
                  </Button>
                </div>
              </GlassmorphicCard>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

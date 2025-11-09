import React, { useState } from 'react';
import {
  Zap,
  Send,
  TrendingUp,
  CheckCircle2,
  Bot,
  FileText,
  Play,
  Pause,
  Settings2,
  Info
} from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Notification } from './NotificationCenter';

interface WebhookSimulatorProps {
  onAddNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
}

export function WebhookSimulator({ onAddNotification }: WebhookSimulatorProps) {
  const [open, setOpen] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationLog, setSimulationLog] = useState<Array<{
    id: string;
    type: string;
    message: string;
    timestamp: string;
  }>>([]);

  const simulateAgentRateUpdate = async () => {
    setIsSimulating(true);
    
    const currencies = ['USD/SGD', 'EUR/SGD', 'GBP/SGD', 'JPY/SGD', 'AUD/SGD'];
    const agents = ['Agent A', 'Agent B', 'Agent C'];
    const randomCurrency = currencies[Math.floor(Math.random() * currencies.length)];
    const randomAgent = agents[Math.floor(Math.random() * agents.length)];
    const buyRate = (1.3 + Math.random() * 0.2).toFixed(4);
    const sellRate = (parseFloat(buyRate) + 0.02).toFixed(4);

    // Log the webhook event
    const logEntry = {
      id: Date.now().toString(),
      type: 'Telegram Bot → Rate Update',
      message: `Agent "${randomAgent}" updated ${randomCurrency} rates via Telegram`,
      timestamp: new Date().toLocaleTimeString(),
    };
    setSimulationLog(prev => [logEntry, ...prev]);

    // Simulate webhook delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Add notification
    onAddNotification({
      type: 'rate_update',
      title: `📊 New Rate Update from ${randomAgent}`,
      message: `${randomCurrency}: Buy ${buyRate} | Sell ${sellRate} (Updated via Telegram Bot)`,
      data: {
        agent: randomAgent,
        currency: randomCurrency,
        buyRate,
        sellRate,
        source: 'telegram_bot',
      },
    });

    setIsSimulating(false);
  };

  const simulateTransactionApproval = async () => {
    setIsSimulating(true);

    const transactionId = `TXN-${Math.floor(100000 + Math.random() * 900000)}`;
    const amount = (1000 + Math.random() * 9000).toFixed(2);
    const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'AUD'];
    const randomCurrency = currencies[Math.floor(Math.random() * currencies.length)];
    const customers = ['John Smith', 'Maria Garcia', 'Wei Zhang', 'Ahmed Hassan'];
    const randomCustomer = customers[Math.floor(Math.random() * customers.length)];

    // Log the webhook event
    const logEntry = {
      id: Date.now().toString(),
      type: 'System → Transaction Approval',
      message: `Transaction ${transactionId} was approved by supervisor`,
      timestamp: new Date().toLocaleTimeString(),
    };
    setSimulationLog(prev => [logEntry, ...prev]);

    // Simulate webhook delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Add notification
    onAddNotification({
      type: 'transaction_approval',
      title: `✅ Transaction Approved`,
      message: `${transactionId} - ${randomCurrency} ${amount} for ${randomCustomer}`,
      data: {
        transactionId,
        amount,
        currency: randomCurrency,
        customer: randomCustomer,
        status: 'approved',
      },
    });

    setIsSimulating(false);
  };

  const simulateBatchEvents = async () => {
    setIsSimulating(true);

    // Simulate multiple events in sequence
    await simulateAgentRateUpdate();
    await new Promise(resolve => setTimeout(resolve, 2000));
    await simulateTransactionApproval();
    await new Promise(resolve => setTimeout(resolve, 2000));
    await simulateAgentRateUpdate();

    setIsSimulating(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="gap-2 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200 hover:from-purple-100 hover:to-blue-100"
        >
          <Zap className="w-4 h-4 text-purple-600" />
          Webhook Simulator
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-purple-600" />
            Real-Time Webhook Event Simulator
          </DialogTitle>
          <DialogDescription>
            Simulate incoming webhook events from Telegram Bot and transaction approval system
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto space-y-4 py-4">
          {/* Info Card */}
          <Card className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
            <div className="flex gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm mb-2">
                  In production, these webhooks would be triggered automatically when:
                </p>
                <ul className="text-xs text-muted-foreground space-y-1 ml-4 list-disc">
                  <li>An agent sends rate updates via Telegram Bot</li>
                  <li>A supervisor approves a pending remittance transaction</li>
                  <li>System events occur that require immediate notification</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Simulation Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Agent Rate Update Card */}
            <Card className="p-6 hover:shadow-lg transition-all border-blue-200 bg-gradient-to-br from-blue-50/50 to-white">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-3 rounded-lg bg-blue-100">
                  <Bot className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm mb-1">Telegram Bot Rate Update</h3>
                  <p className="text-xs text-muted-foreground">
                    Simulates an agent updating exchange rates via Telegram
                  </p>
                </div>
              </div>
              <div className="bg-gray-50 rounded-md p-3 mb-4 border border-gray-200">
                <p className="text-xs mb-2">
                  <span className="text-muted-foreground">Webhook Endpoint:</span>
                </p>
                <code className="text-xs bg-white px-2 py-1 rounded border block overflow-x-auto">
                  POST /api/webhooks/telegram/rates
                </code>
              </div>
              <Button
                onClick={simulateAgentRateUpdate}
                disabled={isSimulating}
                className="w-full bg-blue-600 hover:bg-blue-700 gap-2"
              >
                {isSimulating ? (
                  <>
                    <Pause className="w-4 h-4 animate-pulse" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Trigger Rate Update
                  </>
                )}
              </Button>
            </Card>

            {/* Transaction Approval Card */}
            <Card className="p-6 hover:shadow-lg transition-all border-green-200 bg-gradient-to-br from-green-50/50 to-white">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-3 rounded-lg bg-green-100">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm mb-1">Transaction Approval</h3>
                  <p className="text-xs text-muted-foreground">
                    Simulates a pending transaction being approved
                  </p>
                </div>
              </div>
              <div className="bg-gray-50 rounded-md p-3 mb-4 border border-gray-200">
                <p className="text-xs mb-2">
                  <span className="text-muted-foreground">Webhook Endpoint:</span>
                </p>
                <code className="text-xs bg-white px-2 py-1 rounded border block overflow-x-auto">
                  POST /api/webhooks/transactions/approval
                </code>
              </div>
              <Button
                onClick={simulateTransactionApproval}
                disabled={isSimulating}
                className="w-full bg-green-600 hover:bg-green-700 gap-2"
              >
                {isSimulating ? (
                  <>
                    <Pause className="w-4 h-4 animate-pulse" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Trigger Approval
                  </>
                )}
              </Button>
            </Card>
          </div>

          {/* Batch Simulation */}
          <Card className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Settings2 className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="text-sm">Batch Event Simulation</p>
                  <p className="text-xs text-muted-foreground">
                    Trigger multiple webhook events in sequence
                  </p>
                </div>
              </div>
              <Button
                onClick={simulateBatchEvents}
                disabled={isSimulating}
                variant="outline"
                className="gap-2 border-purple-300 hover:bg-purple-100"
              >
                {isSimulating ? (
                  <>
                    <Pause className="w-4 h-4 animate-pulse" />
                    Running...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Run Batch
                  </>
                )}
              </Button>
            </div>
          </Card>

          {/* Event Log */}
          {simulationLog.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm">Webhook Event Log</h3>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  {simulationLog.length} Events Triggered
                </Badge>
              </div>
              <div className="space-y-2 max-h-[200px] overflow-y-auto">
                {simulationLog.map((log) => (
                  <Card key={log.id} className="p-3 bg-gradient-to-r from-gray-50 to-white">
                    <div className="flex items-start gap-3">
                      <Send className="w-4 h-4 text-teal-600 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <Badge variant="outline" className="text-xs">
                            {log.type}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {log.timestamp}
                          </span>
                        </div>
                        <p className="text-xs text-gray-700">{log.message}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Technical Details */}
          <Card className="p-4 bg-gray-50 border-gray-200">
            <h3 className="text-sm mb-3">How It Works</h3>
            <div className="space-y-3 text-xs text-muted-foreground">
              <div className="flex gap-2">
                <span className="text-teal-600">1.</span>
                <p>Webhook payload is received from external source (Telegram Bot or Internal System)</p>
              </div>
              <div className="flex gap-2">
                <span className="text-teal-600">2.</span>
                <p>Server validates and processes the incoming data</p>
              </div>
              <div className="flex gap-2">
                <span className="text-teal-600">3.</span>
                <p>Real-time notification is pushed to all connected clients via WebSocket</p>
              </div>
              <div className="flex gap-2">
                <span className="text-teal-600">4.</span>
                <p>Toast notification appears + notification is added to notification center</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Footer Actions */}
        <div className="flex gap-3 pt-4 border-t">
          <Button
            onClick={() => setSimulationLog([])}
            variant="outline"
            className="flex-1"
            disabled={simulationLog.length === 0}
          >
            Clear Log
          </Button>
          <Button
            onClick={() => setOpen(false)}
            className="flex-1 bg-teal-600 hover:bg-teal-700"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

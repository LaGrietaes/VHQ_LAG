"use client";

import React, { useState } from 'react';
import { UIShell } from '@/components/ui-shell';
import { GhostAgentTools, CEOAgentTools } from '@/components/ui-shell';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Activity, 
  BarChart3, 
  Cpu, 
  Users, 
  Zap,
  Brain,
  BookOpen,
  TrendingUp
} from "lucide-react";

export default function UIShellDemo() {
  const [selectedAgent, setSelectedAgent] = useState<'ghost' | 'ceo'>('ghost');
  const [agentStatus, setAgentStatus] = useState<'idle' | 'active' | 'paused' | 'error' | 'completed'>('idle');
  const [progress, setProgress] = useState(0);
  const [showChat, setShowChat] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const agents = {
    ghost: {
      name: 'GHOST AGENT',
      title: 'Ghost Writer AI',
      subtitle: 'Advanced Content Generation & Management',
      tools: <GhostAgentTools />,
      content: (
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-mono flex items-center space-x-2">
                  <BookOpen className="h-4 w-4" />
                  <span>ACTIVE PROJECTS</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <div className="text-xs text-muted-foreground">Books in progress</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-mono flex items-center space-x-2">
                  <Brain className="h-4 w-4" />
                  <span>AI GENERATED</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">47</div>
                <div className="text-xs text-muted-foreground">Content pieces</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-mono flex items-center space-x-2">
                  <Zap className="h-4 w-4" />
                  <span>EFFICIENCY</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">94%</div>
                <div className="text-xs text-muted-foreground">Success rate</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-mono">RECENT ACTIVITY</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Generated Chapter 3 for "AI Revolution"</span>
                <Badge variant="secondary" className="text-xs">2 min ago</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Analyzed blog post structure</span>
                <Badge variant="secondary" className="text-xs">5 min ago</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Created outline for "Web3 Guide"</span>
                <Badge variant="secondary" className="text-xs">12 min ago</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      )
    },
    ceo: {
      name: 'CEO AGENT',
      title: 'CEO Strategic AI',
      subtitle: 'Executive Decision Support & Analysis',
      tools: <CEOAgentTools />,
      content: (
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-mono flex items-center space-x-2">
                  <TrendingUp className="h-4 w-4" />
                  <span>PERFORMANCE</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+23%</div>
                <div className="text-xs text-muted-foreground">Growth this quarter</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-mono flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>TEAM SIZE</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">156</div>
                <div className="text-xs text-muted-foreground">Active members</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-mono flex items-center space-x-2">
                  <BarChart3 className="h-4 w-4" />
                  <span>EFFICIENCY</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">87%</div>
                <div className="text-xs text-muted-foreground">Resource utilization</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-mono">STRATEGIC INSIGHTS</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Market expansion opportunity identified</span>
                <Badge variant="secondary" className="text-xs">High Priority</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Team productivity increased by 15%</span>
                <Badge variant="secondary" className="text-xs">Positive</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Resource allocation optimization needed</span>
                <Badge variant="secondary" className="text-xs">Action Required</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      )
    }
  };

  const currentAgent = agents[selectedAgent];

  const handlePlay = () => {
    setAgentStatus('active');
    // Simulate progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setAgentStatus('completed');
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 1000);
  };

  const handlePause = () => {
    setAgentStatus('paused');
  };

  const handleReset = () => {
    setAgentStatus('idle');
    setProgress(0);
  };

  return (
    <div className="h-screen">
      {/* Agent Selector */}
      <div className="p-4 border-b border-border bg-card/50">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-mono text-muted-foreground">SELECT AGENT:</span>
          <div className="flex space-x-2">
            <Button
              size="sm"
              variant={selectedAgent === 'ghost' ? "default" : "outline"}
              onClick={() => setSelectedAgent('ghost')}
            >
              GHOST AGENT
            </Button>
            <Button
              size="sm"
              variant={selectedAgent === 'ceo' ? "default" : "outline"}
              onClick={() => setSelectedAgent('ceo')}
            >
              CEO AGENT
            </Button>
          </div>
        </div>
      </div>

      {/* UI Shell */}
      <UIShell
        agentId={selectedAgent}
        agentName={currentAgent.name}
        status={agentStatus}
        progress={progress}
        canUndo={true}
        canRedo={false}
        onUndo={() => console.log('Undo')}
        onRedo={() => console.log('Redo')}
        onPlay={handlePlay}
        onPause={handlePause}
        onReset={handleReset}
        onSave={() => console.log('Save')}
        onExport={() => console.log('Export')}
        onImport={() => console.log('Import')}
        title={currentAgent.title}
        subtitle={currentAgent.subtitle}
        agentSpecificTools={currentAgent.tools}
        showChat={showChat}
        onChatToggle={() => setShowChat(!showChat)}
        showSettings={showSettings}
        onSettingsToggle={() => setShowSettings(!showSettings)}
        onBack={() => console.log('Back')}
        onClose={() => console.log('Close')}
      >
        {currentAgent.content}
      </UIShell>
    </div>
  );
} 
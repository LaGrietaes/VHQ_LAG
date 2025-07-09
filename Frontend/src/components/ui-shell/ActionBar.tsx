"use client";

import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Undo2, 
  Redo2, 
  Play, 
  Pause, 
  RotateCcw, 
  Settings, 
  Save, 
  Download, 
  Upload,
  History,
  Clock,
  Activity,
  Zap,
  AlertCircle,
  CheckCircle,
  Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface ActionBarProps {
  agentId: string;
  agentName: string;
  status: 'idle' | 'active' | 'paused' | 'error' | 'completed';
  progress?: number;
  canUndo?: boolean;
  canRedo?: boolean;
  onUndo?: () => void;
  onRedo?: () => void;
  onPlay?: () => void;
  onPause?: () => void;
  onReset?: () => void;
  onSave?: () => void;
  onExport?: () => void;
  onImport?: () => void;
  children?: React.ReactNode; // Dynamic agent-specific content
}

export const ActionBar: React.FC<ActionBarProps> = ({
  agentId,
  agentName,
  status,
  progress = 0,
  canUndo = false,
  canRedo = false,
  onUndo,
  onRedo,
  onPlay,
  onPause,
  onReset,
  onSave,
  onExport,
  onImport,
  children
}) => {
  const [showHistory, setShowHistory] = useState(false);
  const [lastAction, setLastAction] = useState<string>('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'paused': return 'bg-yellow-500';
      case 'error': return 'bg-red-500';
      case 'completed': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <Activity className="h-4 w-4" />;
      case 'paused': return <Pause className="h-4 w-4" />;
      case 'error': return <AlertCircle className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="border-b border-border bg-card/50 backdrop-blur-sm">
      {/* Main Action Bar */}
      <div className="flex items-center justify-between p-4">
        {/* Left Section - Agent Info & Status */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className={cn(
              "w-3 h-3 rounded-full animate-pulse",
              getStatusColor(status)
            )} />
            <span className="text-sm font-mono text-muted-foreground">
              {agentName.toUpperCase()}
            </span>
            <Badge variant="outline" className="text-xs font-mono">
              {status.toUpperCase()}
            </Badge>
          </div>
          
          {/* Progress Bar */}
          {status === 'active' && (
            <div className="flex items-center space-x-2 w-48">
              <Progress value={progress} className="h-2" />
              <span className="text-xs font-mono text-muted-foreground">
                {Math.round(progress)}%
              </span>
            </div>
          )}
        </div>

        {/* Center Section - Universal Controls */}
        <div className="flex items-center space-x-2">
          {/* Undo/Redo */}
          <div className="flex items-center space-x-1 border-r border-border pr-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={onUndo}
              disabled={!canUndo}
              className="h-8 w-8 p-0"
              title="Undo"
            >
              <Undo2 className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={onRedo}
              disabled={!canRedo}
              className="h-8 w-8 p-0"
              title="Redo"
            >
              <Redo2 className="h-4 w-4" />
            </Button>
          </div>

          {/* Play/Pause/Reset */}
          <div className="flex items-center space-x-1 border-r border-border pr-2">
            {status === 'active' ? (
              <Button
                size="sm"
                variant="outline"
                onClick={onPause}
                className="h-8 px-3"
              >
                <Pause className="h-4 w-4 mr-1" />
                PAUSE
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={onPlay}
                className="h-8 px-3"
                disabled={status === 'completed'}
              >
                <Play className="h-4 w-4 mr-1" />
                START
              </Button>
            )}
            <Button
              size="sm"
              variant="outline"
              onClick={onReset}
              className="h-8 px-3"
            >
              <RotateCcw className="h-4 w-4 mr-1" />
              RESET
            </Button>
          </div>

          {/* Save/Export/Import */}
          <div className="flex items-center space-x-1 border-r border-border pr-2">
            {onSave && (
              <Button
                size="sm"
                variant="ghost"
                onClick={onSave}
                className="h-8 w-8 p-0"
                title="Save"
              >
                <Save className="h-4 w-4" />
              </Button>
            )}
            {onExport && (
              <Button
                size="sm"
                variant="ghost"
                onClick={onExport}
                className="h-8 w-8 p-0"
                title="Export"
              >
                <Download className="h-4 w-4" />
              </Button>
            )}
            {onImport && (
              <Button
                size="sm"
                variant="ghost"
                onClick={onImport}
                className="h-8 w-8 p-0"
                title="Import"
              >
                <Upload className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* History */}
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setShowHistory(!showHistory)}
            className="h-8 w-8 p-0"
            title="History"
          >
            <History className="h-4 w-4" />
          </Button>

          {/* Settings */}
          <Button
            size="sm"
            variant="ghost"
            className="h-8 w-8 p-0"
            title="Settings"
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div>

        {/* Right Section - Performance & Quick Actions */}
        <div className="flex items-center space-x-4">
          {/* Performance Indicator */}
          <div className="flex items-center space-x-2">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-xs font-mono text-muted-foreground">
              PERFORMANCE
            </span>
            <Badge variant="secondary" className="text-xs">
              85%
            </Badge>
          </div>

          {/* Last Action */}
          {lastAction && (
            <div className="text-xs font-mono text-muted-foreground">
              Last: {lastAction}
            </div>
          )}
        </div>
      </div>

      {/* Dynamic Agent-Specific Section */}
      {children && (
        <div className="border-t border-border bg-muted/30">
          <div className="p-4">
            {children}
          </div>
        </div>
      )}

      {/* History Panel */}
      {showHistory && (
        <div className="border-t border-border bg-muted/50 p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-mono font-semibold">ACTION HISTORY</h3>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setShowHistory(false)}
              className="h-6 w-6 p-0"
            >
              ×
            </Button>
          </div>
          <div className="space-y-1 text-xs font-mono text-muted-foreground">
            <div>• Started agent session - 2 minutes ago</div>
            <div>• Generated content - 1 minute ago</div>
            <div>• Saved project - 30 seconds ago</div>
          </div>
        </div>
      )}
    </div>
  );
}; 
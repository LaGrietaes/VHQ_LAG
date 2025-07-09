"use client";

import React, { useState, useEffect } from 'react';
import { ActionBar, ActionBarProps } from './ActionBar';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronLeft, 
  Maximize2, 
  Minimize2,
  X,
  Settings,
  MessageSquare
} from "lucide-react";

export interface UIShellProps extends Omit<ActionBarProps, 'children'> {
  children: React.ReactNode;
  onBack?: () => void;
  onClose?: () => void;
  onMaximize?: () => void;
  onMinimize?: () => void;
  showChat?: boolean;
  onChatToggle?: () => void;
  showSettings?: boolean;
  onSettingsToggle?: () => void;
  title?: string;
  subtitle?: string;
  agentSpecificTools?: React.ReactNode;
}

export const UIShell: React.FC<UIShellProps> = ({
  children,
  onBack,
  onClose,
  onMaximize,
  onMinimize,
  showChat = false,
  onChatToggle,
  showSettings = false,
  onSettingsToggle,
  title,
  subtitle,
  agentSpecificTools,
  ...actionBarProps
}) => {
  const [isMaximized, setIsMaximized] = useState(false);

  const handleMaximize = () => {
    setIsMaximized(!isMaximized);
    onMaximize?.();
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header with Window Controls */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center space-x-4">
          {onBack && (
            <Button
              size="sm"
              variant="ghost"
              onClick={onBack}
              className="h-8 w-8 p-0"
              title="Go Back"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
          )}
          
          <div>
            {title && (
              <h1 className="text-lg font-bold font-mono text-foreground">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-sm font-mono text-muted-foreground">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Agent Status Badge */}
          <Badge variant="outline" className="text-xs font-mono">
            {actionBarProps.status.toUpperCase()}
          </Badge>

          {/* Window Controls */}
          <div className="flex items-center space-x-1">
            {onChatToggle && (
              <Button
                size="sm"
                variant={showChat ? "default" : "ghost"}
                onClick={onChatToggle}
                className="h-8 w-8 p-0"
                title="Toggle Chat"
              >
                <MessageSquare className="h-4 w-4" />
              </Button>
            )}

            {onSettingsToggle && (
              <Button
                size="sm"
                variant={showSettings ? "default" : "ghost"}
                onClick={onSettingsToggle}
                className="h-8 w-8 p-0"
                title="Settings"
              >
                <Settings className="h-4 w-4" />
              </Button>
            )}

            <Button
              size="sm"
              variant="ghost"
              onClick={handleMaximize}
              className="h-8 w-8 p-0"
              title={isMaximized ? "Restore" : "Maximize"}
            >
              {isMaximized ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </Button>

            {onClose && (
              <Button
                size="sm"
                variant="ghost"
                onClick={onClose}
                className="h-8 w-8 p-0 hover:bg-destructive hover:text-destructive-foreground"
                title="Close"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <ActionBar {...actionBarProps}>
        {agentSpecificTools}
      </ActionBar>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Primary Content */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>

        {/* Side Panels */}
        {showChat && (
          <div className="w-80 border-l border-border bg-card/50 backdrop-blur-sm">
            <div className="p-4 border-b border-border">
              <h3 className="text-sm font-mono font-semibold">CHAT INTERFACE</h3>
            </div>
            <div className="p-4">
              {/* Chat content would go here */}
              <div className="text-sm text-muted-foreground">
                Chat interface placeholder
              </div>
            </div>
          </div>
        )}

        {showSettings && (
          <div className="w-80 border-l border-border bg-card/50 backdrop-blur-sm">
            <div className="p-4 border-b border-border">
              <h3 className="text-sm font-mono font-semibold">SETTINGS</h3>
            </div>
            <div className="p-4">
              {/* Settings content would go here */}
              <div className="text-sm text-muted-foreground">
                Settings interface placeholder
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}; 
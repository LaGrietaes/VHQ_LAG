"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  TrendingUp, 
  Users, 
  BarChart3, 
  Target, 
  Zap,
  Settings2,
  Eye,
  Brain,
  Lightbulb
} from "lucide-react";

export const CEOAgentTools: React.FC = () => {
  const [selectedFocus, setSelectedFocus] = useState('strategy');
  const [analysisDepth, setAnalysisDepth] = useState('comprehensive');

  return (
    <div className="flex items-center justify-between w-full">
      {/* Left Section - Focus Area */}
      <div className="flex items-center space-x-4">
        <span className="text-xs font-mono text-muted-foreground">FOCUS AREA:</span>
        <div className="flex items-center space-x-2">
          <Button
            size="sm"
            variant={selectedFocus === 'strategy' ? "default" : "outline"}
            onClick={() => setSelectedFocus('strategy')}
            className="h-7 px-3"
          >
            <Target className="h-3 w-3 mr-1" />
            STRATEGY
          </Button>
          <Button
            size="sm"
            variant={selectedFocus === 'performance' ? "default" : "outline"}
            onClick={() => setSelectedFocus('performance')}
            className="h-7 px-3"
          >
            <TrendingUp className="h-3 w-3 mr-1" />
            PERFORMANCE
          </Button>
          <Button
            size="sm"
            variant={selectedFocus === 'team' ? "default" : "outline"}
            onClick={() => setSelectedFocus('team')}
            className="h-7 px-3"
          >
            <Users className="h-3 w-3 mr-1" />
            TEAM
          </Button>
        </div>
      </div>

      {/* Center Section - Analysis Controls */}
      <div className="flex items-center space-x-4">
        <span className="text-xs font-mono text-muted-foreground">ANALYSIS:</span>
        <Select value={analysisDepth} onValueChange={setAnalysisDepth}>
          <SelectTrigger className="w-40 h-7">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="quick">Quick Scan</SelectItem>
            <SelectItem value="standard">Standard</SelectItem>
            <SelectItem value="comprehensive">Comprehensive</SelectItem>
            <SelectItem value="deep">Deep Dive</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex items-center space-x-2">
          <Brain className="h-4 w-4 text-primary" />
          <Badge variant="secondary" className="text-xs">
            CEO MODE
          </Badge>
        </div>
      </div>

      {/* Right Section - Quick Actions */}
      <div className="flex items-center space-x-2">
        <Button
          size="sm"
          variant="outline"
          className="h-7 px-3"
        >
          <Eye className="h-3 w-3 mr-1" />
          OVERVIEW
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="h-7 px-3"
        >
          <BarChart3 className="h-3 w-3 mr-1" />
          ANALYZE
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="h-7 px-3"
        >
          <Lightbulb className="h-3 w-3 mr-1" />
          INSIGHTS
        </Button>
        <Button
          size="sm"
          variant="ghost"
          className="h-7 w-7 p-0"
        >
          <Settings2 className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
}; 
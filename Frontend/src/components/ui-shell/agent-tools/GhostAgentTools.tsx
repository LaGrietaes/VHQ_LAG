"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  BookOpen, 
  FileText, 
  Rss, 
  Brain, 
  Sparkles,
  Target,
  Zap,
  Settings2
} from "lucide-react";

export const GhostAgentTools: React.FC = () => {
  const [selectedMode, setSelectedMode] = useState('book');
  const [aiIntensity, setAiIntensity] = useState('medium');

  return (
    <div className="flex items-center justify-between w-full">
      {/* Left Section - Content Type Selection */}
      <div className="flex items-center space-x-4">
        <span className="text-xs font-mono text-muted-foreground">CONTENT TYPE:</span>
        <div className="flex items-center space-x-2">
          <Button
            size="sm"
            variant={selectedMode === 'book' ? "default" : "outline"}
            onClick={() => setSelectedMode('book')}
            className="h-7 px-3"
          >
            <BookOpen className="h-3 w-3 mr-1" />
            BOOK
          </Button>
          <Button
            size="sm"
            variant={selectedMode === 'blog' ? "default" : "outline"}
            onClick={() => setSelectedMode('blog')}
            className="h-7 px-3"
          >
            <Rss className="h-3 w-3 mr-1" />
            BLOG
          </Button>
          <Button
            size="sm"
            variant={selectedMode === 'script' ? "default" : "outline"}
            onClick={() => setSelectedMode('script')}
            className="h-7 px-3"
          >
            <FileText className="h-3 w-3 mr-1" />
            SCRIPT
          </Button>
        </div>
      </div>

      {/* Center Section - AI Controls */}
      <div className="flex items-center space-x-4">
        <span className="text-xs font-mono text-muted-foreground">AI INTENSITY:</span>
        <Select value={aiIntensity} onValueChange={setAiIntensity}>
          <SelectTrigger className="w-32 h-7">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="low">Low</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="extreme">Extreme</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex items-center space-x-2">
          <Brain className="h-4 w-4 text-primary" />
          <Badge variant="secondary" className="text-xs">
            AI ACTIVE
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
          <Target className="h-3 w-3 mr-1" />
          ANALYZE
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="h-7 px-3"
        >
          <Sparkles className="h-3 w-3 mr-1" />
          GENERATE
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
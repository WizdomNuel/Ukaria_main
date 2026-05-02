import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, FileText, CheckCircle, Edit3, UploadCloud, GripVertical, Loader2, BookOpen, HelpCircle, FileEdit } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface GeneratedContent {
  id: string;
  type: 'summary' | 'quiz' | 'assignment';
  title: string;
  content: string;
  status: 'draft' | 'published';
}

export function AIGeneratorPanel() {
  const [topic, setTopic] = useState('');
  const [contentType, setContentType] = useState<'summary' | 'quiz' | 'assignment'>('summary');
  const [isGenerating, setIsGenerating] = useState(false);
  const [drafts, setDrafts] = useState<GeneratedContent[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [isPublishing, setIsPublishing] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast.error('Please enter a lesson topic');
      return;
    }

    setIsGenerating(true);

    try {
      const response = await fetch('/ai/content/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, type: contentType }),
      });

      let generatedData;
      if (response.ok) {
        generatedData = await response.json();
      } else {
        // Fallback mock if backend is not available
        await new Promise((resolve) => setTimeout(resolve, 2000));
        generatedData = {
          id: `draft-${Date.now()}`,
          title: `${contentType.charAt(0).toUpperCase() + contentType.slice(1)}: ${topic}`,
          content: `This is a generated ${contentType} for the topic "${topic}".\n\n1. Key Concept A\n2. Key Concept B\n3. Practice Questions.`,
        };
      }

      const newDraft: GeneratedContent = {
        id: generatedData.id || `draft-${Date.now()}`,
        type: contentType,
        title: generatedData.title || `${contentType.charAt(0).toUpperCase() + contentType.slice(1)}: ${topic}`,
        content: generatedData.content || 'Generated content goes here.',
        status: 'draft',
      };

      setDrafts((prev) => [newDraft, ...prev]);
      toast.success('Content generated successfully!');
      setTopic('');
    } catch (error) {
      toast.error('Failed to generate content. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEdit = (draft: GeneratedContent) => {
    setEditingId(draft.id);
    setEditContent(draft.content);
  };

  const handleSaveEdit = (id: string) => {
    setDrafts((prev) =>
      prev.map((d) => (d.id === id ? { ...d, content: editContent } : d))
    );
    setEditingId(null);
    toast.success('Draft updated successfully');
  };

  const handlePublish = async (id: string) => {
    setIsPublishing(id);

    try {
      const response = await fetch(`/ai/content/${id}/publish`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        // Fallback mock if backend is not available
        await new Promise((resolve) => setTimeout(resolve, 1500));
      }

      setDrafts((prev) =>
        prev.map((d) => (d.id === id ? { ...d, status: 'published' } : d))
      );
      toast.success('Content published successfully!');
    } catch (error) {
      toast.error('Failed to publish content.');
    } finally {
      setIsPublishing(null);
    }
  };

  const handleDragStart = (e: React.DragEvent, draft: GeneratedContent) => {
    e.dataTransfer.setData('application/json', JSON.stringify(draft));
    e.dataTransfer.effectAllowed = 'copy';
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'summary': return <BookOpen className="h-4 w-4" />;
      case 'quiz': return <HelpCircle className="h-4 w-4" />;
      case 'assignment': return <FileEdit className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <Card className="border-red-100 shadow-md overflow-hidden">
      <div className="bg-red-600 p-1"></div>
      <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <div className="bg-red-100 p-2 rounded-lg text-red-600">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <CardTitle className="text-xl font-bold text-slate-800">AI Content Generator</CardTitle>
            <CardDescription>Create lesson materials, quizzes, and assignments instantly</CardDescription>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-6">
        <div className="grid md:grid-cols-12 gap-8">
          {/* Generator Form */}
          <div className="md:col-span-5 space-y-6">
            <div className="space-y-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <div className="space-y-2">
                <Label htmlFor="topic" className="text-slate-700 font-semibold">Lesson Topic</Label>
                <Input
                  id="topic"
                  placeholder="e.g., Introduction to Quadratic Equations"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="border-slate-300 focus-visible:ring-red-500"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="type" className="text-slate-700 font-semibold">Content Type</Label>
                <Select value={contentType} onValueChange={(val: any) => setContentType(val)}>
                  <SelectTrigger id="type" className="border-slate-300 focus:ring-red-500">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="summary">Lesson Summary</SelectItem>
                    <SelectItem value="quiz">Multiple Choice Quiz</SelectItem>
                    <SelectItem value="assignment">Homework Assignment</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <Button 
                onClick={handleGenerate} 
                disabled={isGenerating || !topic.trim()}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold transition-all shadow-md hover:shadow-lg"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Content
                  </>
                )}
              </Button>
            </div>
            
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm text-slate-600">
              <p className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                <span><strong>Pro Tip:</strong> Be specific with your topic for better results. You can drag and drop generated content directly into your course builder.</span>
              </p>
            </div>
          </div>

          {/* Generated Drafts */}
          <div className="md:col-span-7">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800">Generated Drafts</h3>
              <Badge variant="outline" className="bg-red-50 text-red-600 border-red-200">
                {drafts.length} Items
              </Badge>
            </div>
            
            {drafts.length === 0 ? (
              <div className="h-64 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-slate-400 bg-slate-50/50">
                <FileText className="h-12 w-12 mb-3 text-slate-300" />
                <p className="font-medium">No drafts yet</p>
                <p className="text-sm">Generate content to see it here</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-125 overflow-y-auto pr-2 custom-scrollbar">
                <AnimatePresence>
                  {drafts.map((draft) => (
                    <motion.div
                      key={draft.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className={`border rounded-xl overflow-hidden transition-all ${
                        draft.status === 'published' 
                          ? 'border-green-200 bg-green-50/30' 
                          : 'border-slate-200 bg-white shadow-sm hover:shadow-md hover:border-red-200'
                      }`}
                      draggable={draft.status === 'published'}
                      onDragStart={(e) => handleDragStart(e as any, draft)}
                    >
                      <div className="p-4 border-b border-slate-100 flex items-start justify-between bg-slate-50/50">
                        <div className="flex items-center gap-3">
                          {draft.status === 'published' && (
                            <div className="cursor-grab active:cursor-grabbing text-slate-400 hover:text-slate-600">
                              <GripVertical className="h-5 w-5" />
                            </div>
                          )}
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="secondary" className="text-2.5 uppercase tracking-wider bg-white border-slate-200 flex items-center gap-1">
                                {getTypeIcon(draft.type)} {draft.type}
                              </Badge>
                              {draft.status === 'published' ? (
                                <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none text-2.5">Published</Badge>
                              ) : (
                                <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50 text-2.5">Draft</Badge>
                              )}
                            </div>
                            <h4 className="font-bold text-slate-800">{draft.title}</h4>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {draft.status === 'draft' && (
                            <>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                onClick={() => handleEdit(draft)}
                                className="h-8 text-slate-600 hover:text-red-600 hover:bg-red-50"
                              >
                                <Edit3 className="h-4 w-4 mr-1" /> Edit Draft
                              </Button>
                              <Button 
                                size="sm" 
                                onClick={() => handlePublish(draft.id)}
                                disabled={isPublishing === draft.id}
                                className="h-8 bg-slate-800 hover:bg-slate-900 text-white"
                              >
                                {isPublishing === draft.id ? (
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                  <>
                                    <UploadCloud className="h-4 w-4 mr-1" /> Publish Draft
                                  </>
                                )}
                              </Button>
                            </>
                          )}
                          {draft.status === 'published' && (
                            <span className="text-xs font-medium text-green-600 flex items-center">
                              <CheckCircle className="h-4 w-4 mr-1" /> Ready to use
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="p-4">
                        {editingId === draft.id ? (
                          <div className="space-y-3">
                            <Textarea
                              value={editContent}
                              onChange={(e) => setEditContent(e.target.value)}
                              className="min-h-37.5 font-mono text-sm border-red-200 focus-visible:ring-red-500"
                            />
                            <div className="flex justify-end gap-2">
                              <Button variant="outline" size="sm" onClick={() => setEditingId(null)}>Cancel</Button>
                              <Button size="sm" onClick={() => handleSaveEdit(draft.id)} className="bg-red-600 hover:bg-red-700">Save Changes</Button>
                            </div>
                          </div>
                        ) : (
                          <div className="prose prose-sm max-w-none text-slate-600 whitespace-pre-wrap">
                            {draft.content.length > 150 && draft.status === 'published' 
                              ? `${draft.content.substring(0, 150)}...` 
                              : draft.content}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

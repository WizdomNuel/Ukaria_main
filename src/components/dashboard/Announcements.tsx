import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Bell, Plus, Megaphone, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { db } from '@/config/firebase';
import { collection, query, onSnapshot, addDoc, serverTimestamp, orderBy } from 'firebase/firestore';
import { useAuth } from '@/contexts/AuthContext';

interface AnnouncementsProps {
  role: 'admin' | 'teacher' | 'student' | 'parent';
}

interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  role: 'admin' | 'teacher';
  date: any;
}

export function Announcements({ role }: AnnouncementsProps) {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    const q = query(collection(db, 'announcements'), orderBy('date', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const announcementsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Announcement[];
      setAnnouncements(announcementsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handlePost = async () => {
    if (!title || !content) {
      toast.error('Please fill in all fields');
      return;
    }
    
    setIsPosting(true);
    
    try {
      await addDoc(collection(db, 'announcements'), {
        title,
        content,
        author: user?.displayName || (role === 'admin' ? 'System Admin' : 'Teacher'),
        role: role === 'admin' ? 'admin' : 'teacher',
        date: serverTimestamp()
      });
      
      setIsModalOpen(false);
      setTitle('');
      setContent('');
      toast.success('Announcement posted successfully');
    } catch (error) {
      console.error("Error posting announcement:", error);
      toast.error("Failed to post announcement");
    } finally {
      setIsPosting(false);
    }
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'Just now';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(date);
  };

  if (loading) {
    return (
      <Card className="h-full flex flex-col border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-primary" />
            Announcements
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full flex flex-col border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Megaphone className="h-5 w-5 text-primary" />
          Announcements
        </CardTitle>
        {(role === 'admin' || role === 'teacher') && (
          <Button size="sm" variant="outline" onClick={() => setIsModalOpen(true)} className="h-8 gap-1">
            <Plus className="h-3.5 w-3.5" />
            Post
          </Button>
        )}
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto pr-2 space-y-4">
        {announcements.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            <Bell className="mx-auto h-8 w-8 opacity-20 mb-2" />
            <p className="text-sm">No announcements yet.</p>
          </div>
        ) : (
          announcements.map((announcement) => (
            <div key={announcement.id} className="border-b border-border/50 pb-4 last:border-0 last:pb-0">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-medium text-sm">{announcement.title}</h4>
                <span className="text-2.5 text-muted-foreground whitespace-nowrap ml-2">
                  {formatDate(announcement.date)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-2">{announcement.content}</p>
              <div className="flex items-center gap-1.5">
                <div className="h-4 w-4 rounded-full bg-primary/10 flex items-center justify-center text-2 font-bold text-primary">
                  {announcement.author ? announcement.author[0].toUpperCase() : 'A'}
                </div>
                <span className="text-2.5 font-medium">{announcement.author || 'Admin'}</span>
              </div>
            </div>
          ))
        )}
      </CardContent>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-106.25">
          <DialogHeader>
            <DialogTitle>Post Announcement</DialogTitle>
            <DialogDescription>
              Create a new platform-wide announcement visible to all users.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input 
                id="title" 
                placeholder="Announcement title" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="content">Message</Label>
              <Textarea 
                id="content" 
                placeholder="Write your announcement here..." 
                className="min-h-25"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModalOpen(false)} disabled={isPosting}>Cancel</Button>
            <Button onClick={handlePost} disabled={isPosting}>
              {isPosting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Post Announcement
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

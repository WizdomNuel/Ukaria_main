import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { FileText, Clock, CheckCircle, AlertCircle, Upload, Download, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { db } from '@/config/firebase';
import { collection, query, onSnapshot, addDoc, serverTimestamp, getDocs, where } from 'firebase/firestore';
import { useAuth } from '@/contexts/AuthContext';

interface Assignment {
  id: string;
  title: string;
  course: string;
  dueDate: any;
  type: string;
  points: number;
  teacherId: string;
  createdAt: any;
}

interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  fileUrl?: string;
  comment?: string;
  status: string;
  grade?: string;
  submittedAt: any;
}

export function StudentAssignments() {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upcoming');

  // Submission Modal State
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [submissionFile, setSubmissionFile] = useState<File | null>(null);
  const [submissionComment, setSubmissionComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!user) return;

    const assignmentsQuery = query(collection(db, 'assignments'));
    const unsubscribeAssignments = onSnapshot(assignmentsQuery, (snapshot) => {
      const assignmentsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Assignment[];
      setAssignments(assignmentsData);
    });

    const submissionsQuery = query(collection(db, 'submissions'), where('studentId', '==', user.uid));
    const unsubscribeSubmissions = onSnapshot(submissionsQuery, (snapshot) => {
      const submissionsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Submission[];
      setSubmissions(submissionsData);
      setLoading(false);
    });

    return () => {
      unsubscribeAssignments();
      unsubscribeSubmissions();
    };
  }, [user]);

  const getAssignmentStatus = (assignmentId: string) => {
    const submission = submissions.find(s => s.assignmentId === assignmentId);
    if (submission) {
      return submission.status;
    }
    return 'pending';
  };

  const getAssignmentSubmission = (assignmentId: string) => {
    return submissions.find(s => s.assignmentId === assignmentId);
  };

  const upcomingAssignments = assignments.filter(a => getAssignmentStatus(a.id) === 'pending' || getAssignmentStatus(a.id) === 'in-progress');
  const completedAssignments = assignments.filter(a => getAssignmentStatus(a.id) === 'submitted' || getAssignmentStatus(a.id) === 'graded');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20';
      case 'in-progress': return 'bg-blue-500/10 text-blue-500 hover:bg-blue-500/20';
      case 'submitted': return 'bg-green-500/10 text-green-500 hover:bg-green-500/20';
      case 'graded': return 'bg-purple-500/10 text-purple-500 hover:bg-purple-500/20';
      default: return 'bg-gray-500/10 text-gray-500 hover:bg-gray-500/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <AlertCircle className="w-4 h-4 mr-1" />;
      case 'in-progress': return <Clock className="w-4 h-4 mr-1" />;
      case 'submitted': return <CheckCircle className="w-4 h-4 mr-1" />;
      case 'graded': return <CheckCircle className="w-4 h-4 mr-1" />;
      default: return <FileText className="w-4 h-4 mr-1" />;
    }
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'No date';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(date);
  };

  const handleOpenSubmitModal = (assignment: Assignment) => {
    setSelectedAssignment(assignment);
    setSubmissionFile(null);
    setSubmissionComment('');
    setIsSubmitModalOpen(true);
  };

  const handleSubmitAssignment = async () => {
    if (!selectedAssignment || !user) return;
    
    setIsSubmitting(true);
    
    try {
      // In a real app, upload the file to Firebase Storage here and get the URL
      const fileUrl = submissionFile ? 'https://example.com/mock-file-url' : '';

      await addDoc(collection(db, 'submissions'), {
        assignmentId: selectedAssignment.id,
        studentId: user.uid,
        fileUrl,
        comment: submissionComment,
        status: 'submitted',
        submittedAt: serverTimestamp()
      });
      
      setIsSubmitModalOpen(false);
      toast.success(`Successfully submitted: ${selectedAssignment.title}`);
    } catch (error) {
      console.error("Error submitting assignment:", error);
      toast.error("Failed to submit assignment.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Assignments</h2>
          <p className="text-muted-foreground">Manage your coursework and track deadlines.</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="px-3 py-1 text-sm">
            {upcomingAssignments.length} Due Soon
          </Badge>
          <Badge variant="outline" className="px-3 py-1 text-sm">
            {completedAssignments.length} Completed
          </Badge>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2 mb-6">
          <TabsTrigger value="upcoming">Upcoming ({upcomingAssignments.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedAssignments.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingAssignments.length === 0 ? (
            <div className="text-center py-12 border border-dashed rounded-xl bg-card/50">
              <CheckCircle className="mx-auto h-12 w-12 text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-medium">All caught up!</h3>
              <p className="text-muted-foreground">You have no upcoming assignments.</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {upcomingAssignments.map((assignment, i) => {
                const status = getAssignmentStatus(assignment.id);
                return (
                <motion.div
                  key={assignment.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="h-full flex flex-col hover:border-primary/50 transition-colors">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start mb-2">
                        <Badge variant="secondary" className="capitalize">
                          {assignment.type}
                        </Badge>
                        <Badge className={getStatusColor(status)} variant="outline">
                          {getStatusIcon(status)}
                          <span className="capitalize">{status.replace('-', ' ')}</span>
                        </Badge>
                      </div>
                      <CardTitle className="text-lg line-clamp-2">{assignment.title}</CardTitle>
                      <CardDescription>{assignment.course}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <div className="space-y-4">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="mr-2 h-4 w-4" />
                          Due: {formatDate(assignment.dueDate)}
                        </div>
                        <div className="text-sm font-medium">
                          Points: {assignment.points}
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="pt-3 border-t">
                      <Button className="w-full gap-2" onClick={() => handleOpenSubmitModal(assignment)}>
                        {status === 'in-progress' ? 'Continue Working' : 'Start Assignment'}
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              )})}
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedAssignments.length === 0 ? (
            <div className="text-center py-12 border border-dashed rounded-xl bg-card/50">
              <CheckCircle className="mx-auto h-12 w-12 text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-medium">No completed assignments</h3>
              <p className="text-muted-foreground">You haven't completed any assignments yet.</p>
            </div>
          ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {completedAssignments.map((assignment, i) => {
              const status = getAssignmentStatus(assignment.id);
              const submission = getAssignmentSubmission(assignment.id);
              return (
              <motion.div
                key={assignment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full flex flex-col opacity-80 hover:opacity-100 transition-opacity">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="secondary" className="capitalize">
                        {assignment.type}
                      </Badge>
                      <Badge className={getStatusColor(status)} variant="outline">
                        {getStatusIcon(status)}
                        <span className="capitalize">{status}</span>
                      </Badge>
                    </div>
                    <CardTitle className="text-lg line-clamp-2">{assignment.title}</CardTitle>
                    <CardDescription>{assignment.course}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="space-y-4">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Submitted: {submission ? formatDate(submission.submittedAt) : 'Unknown'}
                      </div>
                      {submission?.grade && (
                        <div className="p-3 bg-muted rounded-lg flex justify-between items-center">
                          <span className="text-sm font-medium">Grade</span>
                          <span className="text-lg font-bold text-primary">{submission.grade}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="pt-3 border-t">
                    <Button variant="outline" className="w-full gap-2" onClick={() => toast.success('Downloading submission...')}>
                      <Download className="h-4 w-4" />
                      View Submission
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            )})}
          </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Submission Modal */}
      <Dialog open={isSubmitModalOpen} onOpenChange={setIsSubmitModalOpen}>
        <DialogContent className="sm:max-w-125">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5 text-primary" />
              Submit Assignment
            </DialogTitle>
            <DialogDescription>
              Upload your work for "{selectedAssignment?.title}".
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            <div className="bg-muted/50 p-4 rounded-lg border border-border/50">
              <div className="text-sm font-medium">{selectedAssignment?.course}</div>
              <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <Clock className="h-3 w-3" />
                Due: {selectedAssignment ? formatDate(selectedAssignment.dueDate) : ''}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="file-upload">Upload File</Label>
              <Input 
                id="file-upload" 
                type="file" 
                onChange={(e) => setSubmissionFile(e.target.files?.[0] || null)}
                className="cursor-pointer"
              />
              <p className="text-xs text-muted-foreground">Accepted formats: PDF, DOCX, ZIP (Max 50MB)</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="comments">Additional Comments (Optional)</Label>
              <Textarea 
                id="comments" 
                placeholder="Add any notes for your teacher..."
                value={submissionComment}
                onChange={(e) => setSubmissionComment(e.target.value)}
                className="min-h-25"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSubmitModalOpen(false)} disabled={isSubmitting}>Cancel</Button>
            <Button onClick={handleSubmitAssignment} disabled={isSubmitting || (!submissionFile && !submissionComment)}>
              {isSubmitting ? (
                <div className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin mr-2" />
              ) : null}
              Submit Assignment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

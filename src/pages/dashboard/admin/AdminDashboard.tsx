import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, BookOpen, DollarSign, AlertCircle, Settings, Edit, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { MOCK_COURSES } from '@/data/mockData';
import { Announcements } from '@/components/dashboard/Announcements';
import { toast } from 'sonner';

export function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight">Admin Dashboard</h2>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Manage Users</TabsTrigger>
          <TabsTrigger value="courses">Manage Courses</TabsTrigger>
          <TabsTrigger value="settings">Platform Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8">
          {/* Stats Overview */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12,345</div>
                <p className="text-xs text-muted-foreground">+1,200 from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">450</div>
                <p className="text-xs text-muted-foreground">+24 new this week</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$12.5M</div>
                <p className="text-xs text-muted-foreground">+15% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
                <AlertCircle className="h-4 w-4 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">8 teachers, 4 courses</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Recent Registrations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: 'John Doe', role: 'Student', email: 'john@example.com', date: '2 mins ago' },
                    { name: 'Jane Smith', role: 'Teacher', email: 'jane@example.com', date: '1 hour ago' },
                    { name: 'Bob Johnson', role: 'Student', email: 'bob@example.com', date: '3 hours ago' },
                    { name: 'Alice Williams', role: 'Student', email: 'alice@example.com', date: 'Yesterday' },
                    { name: 'Charlie Brown', role: 'Teacher', email: 'charlie@example.com', date: 'Yesterday' },
                  ].map((user, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                          {user.name[0]}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`text-xs px-2 py-1 rounded-full ${user.role === 'Teacher' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                          {user.role}
                        </span>
                        <p className="text-xs text-muted-foreground mt-1">{user.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="col-span-3 space-y-4">
              <div className="h-100">
                <Announcements role="admin" />
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>User Management</CardTitle>
              <div className="flex gap-2">
                <Input placeholder="Search users..." className="w-50" />
                <Button variant="outline" onClick={() => toast.success('Filtering users...')}>Filter</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="grid grid-cols-5 p-4 font-medium border-b bg-muted/50">
                  <div className="col-span-2">User</div>
                  <div>Role</div>
                  <div>Status</div>
                  <div className="text-right">Actions</div>
                </div>
                <div className="divide-y">
                  {[
                    { name: 'John Doe', email: 'john@example.com', role: 'Student', status: 'Active' },
                    { name: 'Jane Smith', email: 'jane@example.com', role: 'Teacher', status: 'Pending' },
                    { name: 'Bob Johnson', email: 'bob@example.com', role: 'Student', status: 'Active' },
                    { name: 'Alice Williams', email: 'alice@example.com', role: 'Admin', status: 'Active' },
                    { name: 'Charlie Brown', email: 'charlie@example.com', role: 'Teacher', status: 'Suspended' },
                  ].map((user, i) => (
                    <div key={i} className="grid grid-cols-5 p-4 items-center hover:bg-muted/50 transition-colors">
                      <div className="col-span-2 flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                          {user.name[0]}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                      <div>
                        <Badge variant={user.role === 'Admin' ? 'default' : user.role === 'Teacher' ? 'secondary' : 'outline'}>
                          {user.role}
                        </Badge>
                      </div>
                      <div>
                        <Badge variant={user.status === 'Active' ? 'default' : user.status === 'Pending' ? 'secondary' : 'destructive'} className={user.status === 'Active' ? 'bg-green-500 hover:bg-green-600' : ''}>
                          {user.status}
                        </Badge>
                      </div>
                      <div className="text-right flex justify-end gap-2">
                        {user.status === 'Pending' && (
                          <Button size="icon" variant="ghost" className="text-green-500 hover:text-green-600 hover:bg-green-50" onClick={() => toast.success('Teacher approved')}>
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                        )}
                        <Button size="icon" variant="ghost" onClick={() => toast.success('Edit user')}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => toast.success('User deleted')}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="courses" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Course Management</CardTitle>
              <div className="flex gap-2">
                <Input placeholder="Search courses..." className="w-50" />
                <Button variant="outline" onClick={() => toast.success('Filtering courses...')}>Filter</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {MOCK_COURSES.slice(0, 5).map((course) => (
                  <div key={course.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-16 rounded bg-muted overflow-hidden shrink-0">
                        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-semibold line-clamp-1">{course.title}</h4>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                          <span className="font-medium text-foreground">{course.instructorName}</span>
                          <span>•</span>
                          <span>${course.price.toLocaleString()}</span>
                          <span>•</span>
                          <Badge variant="secondary" className="text-2.5 px-1 py-0 h-4">{course.level}</Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Published</Badge>
                      <Button size="icon" variant="ghost" onClick={() => toast.success('Editing course...')}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => toast.success('Course deleted.')}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Platform Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium border-b pb-2">General Settings</h3>
                <div className="grid gap-4 max-w-xl">
                  <div className="grid gap-2">
                    <label className="text-sm font-medium">Platform Name</label>
                    <Input defaultValue="Ukaria" />
                  </div>
                  <div className="grid gap-2">
                    <label className="text-sm font-medium">Support Email</label>
                    <Input defaultValue="support@ukaria.com" />
                  </div>
                  <div className="grid gap-2">
                    <label className="text-sm font-medium">Platform Fee (%)</label>
                    <Input type="number" defaultValue="15" />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-medium border-b pb-2">Features</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Allow New Teacher Registrations', enabled: true },
                    { name: 'Require Admin Approval for Courses', enabled: true },
                    { name: 'Enable Public Forums', enabled: false },
                    { name: 'Maintenance Mode', enabled: false },
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center justify-between max-w-xl p-3 border rounded-lg">
                      <span className="text-sm font-medium">{feature.name}</span>
                      <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${feature.enabled ? 'bg-primary' : 'bg-muted'}`}>
                        <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${feature.enabled ? 'left-5.5' : 'left-0.5'}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <Button className="mt-4" onClick={() => toast.success('Settings saved')}>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

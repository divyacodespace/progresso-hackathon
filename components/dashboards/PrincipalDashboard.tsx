import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  TrendingUp,
  Building,
  UserCheck,
  AlertTriangle,
  Award
} from 'lucide-react';
import { mockStudents, mockDepartments } from '../../lib/mockData';

const departmentData = [
  { name: 'CSE', students: 150, passRate: 92 },
  { name: 'ECE', students: 120, passRate: 88 },
  { name: 'MECH', students: 100, passRate: 85 },
  { name: 'CIVIL', students: 80, passRate: 90 }
];

const semesterData = [
  { semester: 'Sem 1', passed: 45, failed: 5 },
  { semester: 'Sem 2', passed: 42, failed: 8 },
  { semester: 'Sem 3', passed: 38, failed: 12 },
  { semester: 'Sem 4', passed: 35, failed: 15 }
];

const attendanceData = [
  { month: 'Jan', attendance: 85 },
  { month: 'Feb', attendance: 88 },
  { month: 'Mar', attendance: 82 },
  { month: 'Apr', attendance: 90 },
  { month: 'May', attendance: 87 }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export function PrincipalDashboard() {
  const totalStudents = mockStudents.length;
  const totalDepartments = mockDepartments.length;
  const studentsWithArrears = mockStudents.filter(s => s.arrears.length > 0).length;
  const overallPassRate = ((totalStudents - studentsWithArrears) / totalStudents * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStudents}</div>
            <p className="text-xs text-muted-foreground">
              +12% from last semester
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Departments</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalDepartments}</div>
            <p className="text-xs text-muted-foreground">
              4 active departments
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pass Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overallPassRate}%</div>
            <p className="text-xs text-muted-foreground">
              +2.5% from last semester
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Students with Arrears</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{studentsWithArrears}</div>
            <p className="text-xs text-muted-foreground">
              Needs attention
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Department Performance</CardTitle>
            <CardDescription>Student count and pass rates by department</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="students" fill="#8884d8" name="Students" />
                <Bar dataKey="passRate" fill="#82ca9d" name="Pass Rate %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Semester-wise Results</CardTitle>
            <CardDescription>Pass/Fail distribution across semesters</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={semesterData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="semester" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="passed" stackId="a" fill="#00C49F" name="Passed" />
                <Bar dataKey="failed" stackId="a" fill="#FF8042" name="Failed" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Attendance Trend</CardTitle>
            <CardDescription>Overall college attendance percentage</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="attendance" stroke="#8884d8" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Achievements</CardTitle>
            <CardDescription>Student accomplishments this month</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-3">
              <Award className="h-5 w-5 text-yellow-500" />
              <div>
                <p className="text-sm font-medium">Coding Competition</p>
                <p className="text-xs text-muted-foreground">3 students won prizes</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Award className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm font-medium">Research Papers</p>
                <p className="text-xs text-muted-foreground">5 papers published</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Award className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm font-medium">Sports Events</p>
                <p className="text-xs text-muted-foreground">2 state level wins</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Administrative shortcuts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">Semester Results</span>
              <Badge variant="outline">Pending</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Faculty Evaluations</span>
              <Badge variant="outline">In Progress</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Admission Process</span>
              <Badge variant="outline">Ready</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Budget Approval</span>
              <Badge variant="destructive">Urgent</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Department Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Department Overview</CardTitle>
          <CardDescription>Detailed department statistics and performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockDepartments.map((dept) => (
              <div key={dept.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{dept.name}</h3>
                  <Badge variant="secondary">{dept.code}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">HoD: {dept.hodName}</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Students</span>
                    <span>
                      {departmentData.find(d => d.name === dept.code)?.students || 0}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Pass Rate</span>
                    <span>
                      {departmentData.find(d => d.name === dept.code)?.passRate || 0}%
                    </span>
                  </div>
                  <Progress 
                    value={departmentData.find(d => d.name === dept.code)?.passRate || 0} 
                    className="h-2"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
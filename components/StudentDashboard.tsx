import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from './ui/table';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Trophy,
  Download,
  FileText,
  BookOpen,
  Target,
  TrendingUp
} from 'lucide-react';
import { mockStudents } from '../lib/mockData';
import { User as UserType } from '../types';

interface StudentDashboardProps {
  user: UserType;
}

export function StudentDashboard({ user }: StudentDashboardProps) {
  // In a real app, we'd fetch student data based on user.id
  const student = mockStudents[0]; // Using first student as example
  
  const semesterMarks = student.marks.map(mark => ({
    subject: mark.subject.split(' ').slice(0, 2).join(' '), // Shortened names
    internal: mark.internal,
    cat1: mark.cat1,
    cat2: mark.cat2,
    assignment: mark.assignment
  }));

  const attendanceData = student.marks.map(mark => ({
    subject: mark.subject.split(' ').slice(0, 2).join(' '),
    attendance: mark.attendance,
    color: mark.attendance >= 75 ? '#00C49F' : '#FF8042'
  }));

  const overallAttendance = Math.round(
    student.marks.reduce((sum, mark) => sum + mark.attendance, 0) / student.marks.length
  );

  const overallAverage = Math.round(
    student.marks.reduce((sum, mark) => sum + mark.internal, 0) / student.marks.length
  );

  const getResidenceIcon = (type: string) => {
    switch (type) {
      case 'hostel': return '🏨';
      case 'pg': return '🏠';
      case 'van': return '🚐';
      case 'home': return '🏡';
      default: return '📍';
    }
  };

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={student.photo} alt={student.name} />
              <AvatarFallback className="text-lg">
                {student.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 space-y-2">
              <div>
                <h2 className="text-2xl font-bold">{student.name}</h2>
                <p className="text-muted-foreground font-mono">{student.rollNo}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span>{student.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{student.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{student.department}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>Semester {student.semester}, Section {student.section}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col space-y-2">
              <Button variant="outline" size="sm">
                <FileText className="w-4 h-4 mr-2" />
                Download Report
              </Button>
              <Button variant="outline" size="sm">
                <User className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Average</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overallAverage}/20</div>
            <Progress value={overallAverage * 5} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overallAttendance}%</div>
            <Progress 
              value={overallAttendance} 
              className="mt-2"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Subjects</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{student.marks.length}</div>
            <p className="text-xs text-muted-foreground">
              Current semester
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Achievements</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{student.achievements.length}</div>
            <p className="text-xs text-muted-foreground">
              Total earned
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Academic Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Subject-wise Performance</CardTitle>
            <CardDescription>Internal marks breakdown by subject</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={semesterMarks}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="internal" fill="#8884d8" name="Internal Marks" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Attendance Overview</CardTitle>
            <CardDescription>Subject-wise attendance percentage</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="attendance" fill="#82ca9d" name="Attendance %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Marks Table */}
      <Card>
        <CardHeader>
          <CardTitle>Current Semester Marks</CardTitle>
          <CardDescription>
            Detailed breakdown of all assessments for Semester {student.semester}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Subject</TableHead>
                <TableHead>CAT 1</TableHead>
                <TableHead>CAT 2</TableHead>
                <TableHead>Assignment</TableHead>
                <TableHead>Attendance</TableHead>
                <TableHead>Internal</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {student.marks.map((mark, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{mark.subject}</TableCell>
                  <TableCell>{mark.cat1}/20</TableCell>
                  <TableCell>{mark.cat2}/20</TableCell>
                  <TableCell>{mark.assignment}/20</TableCell>
                  <TableCell>
                    <Badge 
                      variant={mark.attendance >= 75 ? "secondary" : "destructive"}
                    >
                      {mark.attendance}%
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono font-bold">
                    {mark.internal}/20
                  </TableCell>
                  <TableCell>
                    {mark.internal >= 8 ? (
                      <Badge variant="secondary">Pass</Badge>
                    ) : (
                      <Badge variant="destructive">Need Improvement</Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Personal Information & Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">Guardian Information</h4>
              <div className="space-y-1 text-sm">
                <p><span className="font-medium">Name:</span> {student.guardianInfo.name}</p>
                <p><span className="font-medium">Relationship:</span> {student.guardianInfo.relationship}</p>
                <p><span className="font-medium">Phone:</span> {student.guardianInfo.phone}</p>
                <p><span className="font-medium">Email:</span> {student.guardianInfo.email}</p>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2">Residence Information</h4>
              <div className="space-y-1 text-sm">
                <div className="flex items-center space-x-2">
                  <span>{getResidenceIcon(student.residenceInfo.type)}</span>
                  <span className="capitalize font-medium">{student.residenceInfo.type}</span>
                </div>
                <p>{student.residenceInfo.address}</p>
                {student.residenceInfo.contactNumber && (
                  <p><span className="font-medium">Contact:</span> {student.residenceInfo.contactNumber}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Trophy className="w-5 h-5" />
              <span>Recent Achievements</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {student.achievements.length > 0 ? (
              <div className="space-y-4">
                {student.achievements.map((achievement) => (
                  <div key={achievement.id} className="border rounded-lg p-3">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <h4 className="font-medium">{achievement.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {achievement.description}
                        </p>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <span>{achievement.date}</span>
                          <Badge variant="outline" className="text-xs">
                            {achievement.category}
                          </Badge>
                        </div>
                      </div>
                      {achievement.certificate && (
                        <Button variant="outline" size="sm">
                          <Download className="w-3 h-3 mr-1" />
                          View
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Trophy className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No achievements yet</p>
                <p className="text-sm">Keep working hard!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Arrears Section (if any) */}
      {student.arrears.length > 0 && (
        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive">Pending Arrears</CardTitle>
            <CardDescription>
              Subjects that need to be cleared
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {student.arrears.map((arrear, index) => (
                <Badge key={index} variant="destructive">
                  {arrear}
                </Badge>
              ))}
            </div>
            <div className="mt-4">
              <Button variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                View Arrear Exam Schedule
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
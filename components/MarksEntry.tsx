import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Save, 
  Upload, 
  Download, 
  Calculator,
  BookOpen,
  Users,
  CheckCircle
} from 'lucide-react';
import { mockStudents, mockSubjects, defaultMarkingScheme } from '../lib/mockData';

interface MarkEntry {
  studentId: string;
  cat1: number;
  cat2: number;
  assignment: number;
  attendance: number;
}

export function MarksEntry() {
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedExam, setSelectedExam] = useState('cat1');
  const [marks, setMarks] = useState<MarkEntry[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const calculateInternal = (cat1: number, cat2: number, assignment: number, attendance: number) => {
    const { cat1Weight, cat2Weight, assignmentWeight, attendanceWeight } = defaultMarkingScheme;
    
    const attendanceMarks = attendance >= 75 ? 10 : attendance >= 50 ? 5 : 0;
    
    return Math.round(
      (cat1 * cat1Weight / 100) + 
      (cat2 * cat2Weight / 100) + 
      (assignment * assignmentWeight / 100) + 
      (attendanceMarks * attendanceWeight / 100)
    );
  };

  const initializeMarks = (subjectName: string) => {
    const studentsForSubject = mockStudents.filter(s => 
      s.marks.some(m => m.subject === subjectName)
    );
    
    const initialMarks = studentsForSubject.map(student => {
      const existingMark = student.marks.find(m => m.subject === subjectName);
      return {
        studentId: student.id,
        cat1: existingMark?.cat1 || 0,
        cat2: existingMark?.cat2 || 0,
        assignment: existingMark?.assignment || 0,
        attendance: existingMark?.attendance || 0
      };
    });
    
    setMarks(initialMarks);
  };

  const handleSubjectChange = (subjectId: string) => {
    const subject = mockSubjects.find(s => s.id === subjectId);
    if (subject) {
      setSelectedSubject(subject.name);
      initializeMarks(subject.name);
    }
  };

  const updateMark = (studentId: string, field: keyof MarkEntry, value: number) => {
    setMarks(prev => prev.map(mark => 
      mark.studentId === studentId 
        ? { ...mark, [field]: value }
        : mark
    ));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      alert('Marks saved successfully!');
    }, 1500);
  };

  const getStudentInfo = (studentId: string) => {
    return mockStudents.find(s => s.id === studentId);
  };

  const studentsWithMarks = marks.map(mark => {
    const student = getStudentInfo(mark.studentId);
    return {
      ...mark,
      student,
      internal: calculateInternal(mark.cat1, mark.cat2, mark.assignment, mark.attendance)
    };
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Marks Entry</h2>
          <p className="text-muted-foreground">
            Enter and manage student marks for CAT, assignments, and attendance
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Import Excel
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Subject and Exam Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="w-5 h-5" />
            <span>Select Subject & Assessment</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Select onValueChange={handleSubjectChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  {mockSubjects.map((subject) => (
                    <SelectItem key={subject.id} value={subject.id}>
                      {subject.name} ({subject.code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="exam">Assessment Type</Label>
              <Select value={selectedExam} onValueChange={setSelectedExam}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cat1">CAT 1 (25%)</SelectItem>
                  <SelectItem value="cat2">CAT 2 (25%)</SelectItem>
                  <SelectItem value="assignment">Assignment (20%)</SelectItem>
                  <SelectItem value="attendance">Attendance (10%)</SelectItem>
                  <SelectItem value="all">All Components</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {selectedSubject && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Marking Scheme</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-blue-700">CAT 1:</span> 25% (20 marks)
                </div>
                <div>
                  <span className="text-blue-700">CAT 2:</span> 25% (20 marks)
                </div>
                <div>
                  <span className="text-blue-700">Assignment:</span> 20% (20 marks)
                </div>
                <div>
                  <span className="text-blue-700">Attendance:</span> 10% (≥75% = 10 marks)
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Marks Entry Table */}
      {selectedSubject && marks.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Students - {selectedSubject}</span>
              </div>
              <Badge variant="outline">
                {studentsWithMarks.length} Students
              </Badge>
            </CardTitle>
            <CardDescription>
              Enter marks for each student. Internal marks are calculated automatically.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedExam} onValueChange={setSelectedExam}>
              <TabsList>
                <TabsTrigger value="cat1">CAT 1</TabsTrigger>
                <TabsTrigger value="cat2">CAT 2</TabsTrigger>
                <TabsTrigger value="assignment">Assignment</TabsTrigger>
                <TabsTrigger value="attendance">Attendance</TabsTrigger>
                <TabsTrigger value="all">All Components</TabsTrigger>
              </TabsList>

              <TabsContent value="cat1">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Roll No</TableHead>
                      <TableHead>Student Name</TableHead>
                      <TableHead>CAT 1 (out of 20)</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {studentsWithMarks.map((entry) => (
                      <TableRow key={entry.studentId}>
                        <TableCell className="font-mono">
                          {entry.student?.rollNo}
                        </TableCell>
                        <TableCell>{entry.student?.name}</TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="20"
                            value={entry.cat1}
                            onChange={(e) => updateMark(entry.studentId, 'cat1', parseInt(e.target.value) || 0)}
                            className="w-20"
                          />
                        </TableCell>
                        <TableCell>
                          {entry.cat1 >= 8 ? (
                            <Badge variant="secondary">Pass</Badge>
                          ) : (
                            <Badge variant="destructive">Fail</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="cat2">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Roll No</TableHead>
                      <TableHead>Student Name</TableHead>
                      <TableHead>CAT 2 (out of 20)</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {studentsWithMarks.map((entry) => (
                      <TableRow key={entry.studentId}>
                        <TableCell className="font-mono">
                          {entry.student?.rollNo}
                        </TableCell>
                        <TableCell>{entry.student?.name}</TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="20"
                            value={entry.cat2}
                            onChange={(e) => updateMark(entry.studentId, 'cat2', parseInt(e.target.value) || 0)}
                            className="w-20"
                          />
                        </TableCell>
                        <TableCell>
                          {entry.cat2 >= 8 ? (
                            <Badge variant="secondary">Pass</Badge>
                          ) : (
                            <Badge variant="destructive">Fail</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="assignment">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Roll No</TableHead>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Assignment (out of 20)</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {studentsWithMarks.map((entry) => (
                      <TableRow key={entry.studentId}>
                        <TableCell className="font-mono">
                          {entry.student?.rollNo}
                        </TableCell>
                        <TableCell>{entry.student?.name}</TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="20"
                            value={entry.assignment}
                            onChange={(e) => updateMark(entry.studentId, 'assignment', parseInt(e.target.value) || 0)}
                            className="w-20"
                          />
                        </TableCell>
                        <TableCell>
                          {entry.assignment >= 8 ? (
                            <Badge variant="secondary">Pass</Badge>
                          ) : (
                            <Badge variant="destructive">Fail</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="attendance">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Roll No</TableHead>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Attendance (%)</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {studentsWithMarks.map((entry) => (
                      <TableRow key={entry.studentId}>
                        <TableCell className="font-mono">
                          {entry.student?.rollNo}
                        </TableCell>
                        <TableCell>{entry.student?.name}</TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            value={entry.attendance}
                            onChange={(e) => updateMark(entry.studentId, 'attendance', parseInt(e.target.value) || 0)}
                            className="w-20"
                          />
                        </TableCell>
                        <TableCell>
                          {entry.attendance >= 75 ? (
                            <Badge variant="secondary">Eligible</Badge>
                          ) : (
                            <Badge variant="destructive">Below 75%</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="all">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Roll No</TableHead>
                      <TableHead>Student Name</TableHead>
                      <TableHead>CAT 1</TableHead>
                      <TableHead>CAT 2</TableHead>
                      <TableHead>Assignment</TableHead>
                      <TableHead>Attendance</TableHead>
                      <TableHead>Internal Total</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {studentsWithMarks.map((entry) => (
                      <TableRow key={entry.studentId}>
                        <TableCell className="font-mono">
                          {entry.student?.rollNo}
                        </TableCell>
                        <TableCell>{entry.student?.name}</TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="20"
                            value={entry.cat1}
                            onChange={(e) => updateMark(entry.studentId, 'cat1', parseInt(e.target.value) || 0)}
                            className="w-16"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="20"
                            value={entry.cat2}
                            onChange={(e) => updateMark(entry.studentId, 'cat2', parseInt(e.target.value) || 0)}
                            className="w-16"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="20"
                            value={entry.assignment}
                            onChange={(e) => updateMark(entry.studentId, 'assignment', parseInt(e.target.value) || 0)}
                            className="w-16"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            value={entry.attendance}
                            onChange={(e) => updateMark(entry.studentId, 'attendance', parseInt(e.target.value) || 0)}
                            className="w-16"
                          />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <span className="font-mono font-bold">
                              {entry.internal}/20
                            </span>
                            <Calculator className="w-4 h-4 text-muted-foreground" />
                          </div>
                        </TableCell>
                        <TableCell>
                          {entry.internal >= defaultMarkingScheme.passingMarks ? (
                            <Badge variant="secondary">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Pass
                            </Badge>
                          ) : (
                            <Badge variant="destructive">Fail</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>

            <div className="flex justify-between items-center mt-6 pt-4 border-t">
              <div className="text-sm text-muted-foreground">
                Total Students: {studentsWithMarks.length} | 
                Passing: {studentsWithMarks.filter(s => s.internal >= defaultMarkingScheme.passingMarks).length} | 
                Failing: {studentsWithMarks.filter(s => s.internal < defaultMarkingScheme.passingMarks).length}
              </div>
              <Button onClick={handleSave} disabled={isSaving}>
                <Save className="w-4 h-4 mr-2" />
                {isSaving ? 'Saving...' : 'Save Marks'}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {!selectedSubject && (
        <Card>
          <CardContent className="text-center py-12">
            <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-muted-foreground mb-2">
              Select a Subject to Begin
            </h3>
            <p className="text-sm text-muted-foreground">
              Choose a subject from the dropdown above to start entering marks
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
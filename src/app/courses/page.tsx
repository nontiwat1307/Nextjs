export default function CoursesPage() {
  type Course = {
    id: number;
    code: string;
    title: string;
    credits: number;
    isOpen: boolean;
  };

  const courses: Course[] = [
    {
      id: 1,
      code: "10301231",
      title: "1.Web Technology",
      credits: 3,
      isOpen: true,
    },
    {
      id: 2,
      code: "10301232",
      title: "2.Database Systems",
      credits: 3,
      isOpen: false,
    },
  ];

  return (
    <div>
      {courses.map((course , index) => (
        <article key={course.id} className="courseCard">
          <h2>{course.title}</h2>
          <p>รหัสวิชา: {course.code}</p>
          <p>{course.credits} หน่วยกิต</p>
          <p>
            {course.isOpen ? "เปิดลงทะเบียน" : "ปิดลงทะเบียน"}
          </p>
        </article>
      ))}
    </div>
  );
}
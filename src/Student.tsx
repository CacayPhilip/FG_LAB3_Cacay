interface studentProps {
    name: string;
    id: number;
    course: string;
}
function Student({ name, id, course }: studentProps) {
    return (
        <div className="students">
            <h2>{name}</h2>
            <p>ID: {id}</p>
            <p>Course: {course}</p>
        </div>
    );
}
export default Student;

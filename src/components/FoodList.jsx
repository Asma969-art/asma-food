// src/components/StudentList.jsx

function StudentList({
  students,
  deleteStudent,
  editStudent,
}) {
  if (!students || students.length === 0) {
    return (
      <div className="student-grid">
        <div className="empty-state">
          <div className="empty-icon">📚</div>
          <h3>Aucun étudiant</h3>
          <p>Ajoutez votre premier étudiant en remplissant le formulaire ci-dessus.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="student-grid">
      {students.map((student) => {
        const grade = Number(student.grade);
        
        // Récupérer le nom complet (soit name soit firstName + lastName)
        const fullName = student.name || `${student.firstName || ""} ${student.lastName || ""}`;
        const firstLetter = fullName.charAt(0).toUpperCase();

        return (
          <div className="student-card" key={student.id}>
            <div className="student-header">
              <div className="student-avatar">
                {firstLetter}
              </div>
              <div className={grade >= 10 ? "status admitted" : "status failed"}>
                {grade >= 10 ? "Admis" : "Rattrapage"}
              </div>
            </div>

            <h3>{fullName}</h3>

            <div className="student-info">
              <p>
                🎂 Âge : <strong>{student.age}</strong>
              </p>
              <p>
                📚 Filière : <strong>{student.major}</strong>
              </p>
              <p>
                🎓 Niveau : <strong>{student.level}</strong>
              </p>
              <p>
                📊 Moyenne : <strong>{student.grade}/20</strong>
              </p>
            </div>

            <div className="progress-container">
              <div
                className="progress-bar"
                style={{
                  width: `${(grade / 20) * 100}%`,
                }}
              />
            </div>

            <div className="student-actions">
              <button className="edit-btn" onClick={() => editStudent(student)}>
                ✏️ Modifier
              </button>
              <button className="delete-btn" onClick={() => deleteStudent(student.id)}>
                🗑 Supprimer
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StudentList;
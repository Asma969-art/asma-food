import { useEffect, useState } from "react";

function StudentForm({
  addStudent,
  editingStudent,
  updateStudent,
  cancelEdit,
}) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [major, setMajor] = useState("");
  const [level, setLevel] = useState("");
  const [grade, setGrade] = useState("");

  const levels = [
    "Licence 1",
    "Licence 2", 
    "Licence 3",
    "Master 1",
    "Master 2",
    "Doctorat",
    "Post-Doctorat"
  ];

  const majors = [
    "Informatique",
    "Mathématiques",
    "Physique",
    "Chimie",
    "Biologie",
    "Économie",
    "Gestion",
    "Droit",
    "Lettres",
    "Histoire",
    "Psychologie",
    "Médecine"
  ];

  useEffect(() => {
    if (editingStudent) {
      setFirstName(editingStudent.firstName || "");
      setLastName(editingStudent.lastName || "");
      setAge(editingStudent.age || "");
      setMajor(editingStudent.major || "");
      setLevel(editingStudent.level || "");
      setGrade(editingStudent.grade || "");
    } else {
      resetForm();
    }
  }, [editingStudent]);

  const resetForm = () => {
    setFirstName("");
    setLastName("");
    setAge("");
    setMajor("");
    setLevel("");
    setGrade("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!firstName || !lastName || !age || !major || !level || !grade) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    if (age < 16 || age > 100) {
      alert("L'âge doit être compris entre 16 et 100 ans");
      return;
    }

    if (grade < 0 || grade > 20) {
      alert("La moyenne doit être comprise entre 0 et 20");
      return;
    }

    const studentData = {
      id: editingStudent ? editingStudent.id : Date.now(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      name: `${firstName.trim()} ${lastName.trim()}`,
      age: parseInt(age),
      major: major,
      level: level,
      grade: parseFloat(grade),
    };

    if (editingStudent) {
      updateStudent(studentData);
    } else {
      addStudent(studentData);
    }

    resetForm();
  };

  const handleCancel = () => {
    resetForm();
    cancelEdit();
  };

  return (
    <form className="student-form-enhanced" onSubmit={handleSubmit}>
      <div className="form-header">
        <div className="form-icon">
          {editingStudent ? "✏️" : "➕"}
        </div>
        <div className="form-title-section">
          <h2>
            {editingStudent ? "Modifier l'Étudiant" : "Ajouter un Nouvel Étudiant"}
          </h2>
          <p>
            {editingStudent 
              ? "Mettez à jour les informations de l'étudiant" 
              : "Remplissez tous les champs pour inscrire un étudiant"}
          </p>
        </div>
      </div>

      <div className="form-grid-enhanced">
        <div className="form-group">
          <label>
            <span className="label-icon">👤</span>
            Prénom
            <span className="required">*</span>
          </label>
          <input
            type="text"
            placeholder=""
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="form-input"
          />
          <small>Prénom de l'étudiant</small>
        </div>

        <div className="form-group">
          <label>
            <span className="label-icon">👤</span>
            Nom
            <span className="required">*</span>
          </label>
          <input
            type="text"
            placeholder=""
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="form-input"
          />
          <small>Nom de famille</small>
        </div>

        <div className="form-group">
          <label>
            <span className="label-icon">🎂</span>
            Âge
            <span className="required">*</span>
          </label>
          <input
            type="number"
            placeholder=""
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="form-input"
            min="16"
            max="100"
          />
          <small>Âge de l'étudiant (16-100 ans)</small>
        </div>

        <div className="form-group">
          <label>
            <span className="label-icon">📚</span>
            Filière
            <span className="required">*</span>
          </label>
          <select
            value={major}
            onChange={(e) => setMajor(e.target.value)}
            className="form-select"
          >
            <option value="">Sélectionnez une filière</option>
            {majors.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <small>Filière d'études principale</small>
        </div>

        <div className="form-group">
          <label>
            <span className="label-icon">🎓</span>
            Niveau
            <span className="required">*</span>
          </label>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="form-select"
          >
            <option value="">Sélectionnez un niveau</option>
            {levels.map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          <small>Niveau d'études actuel</small>
        </div>

        <div className="form-group">
          <label>
            <span className="label-icon">📊</span>
            Moyenne
            <span className="required">*</span>
          </label>
          <input
            type="number"
            step="0.1"
            placeholder=""
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="form-input"
            min="0"
            max="20"
          />
          <small>Moyenne générale sur 20</small>
        </div>
      </div>

      <div className="form-actions-enhanced">
        <button type="submit" className="submit-btn">
          <span className="btn-icon">{editingStudent ? "💾" : "➕"}</span>
          {editingStudent ? "Mettre à jour" : "Ajouter l'étudiant"}
        </button>

        {editingStudent && (
          <button type="button" className="cancel-btn-enhanced" onClick={handleCancel}>
            <span className="btn-icon">✕</span>
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;
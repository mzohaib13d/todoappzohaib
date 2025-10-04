// React سے useState ہُک (hook) امپورٹ کر رہے ہیں – یہ ڈیٹا یاد رکھنے کے لئے ہے
import { useState } from "react";
// SweetAlert2 امپورٹ کر رہے ہیں – خوبصورت پاپ اپ کے لئے
import Swal from "sweetalert2";
// اپنی سی ایس ایس فائل امپورٹ کر رہے ہیں تاکہ سٹائلنگ ہو جائے
import "./App.css";
// ڈویلپر ٹولز روکنے والا ہُک امپورٹ کریں
import usePreventDevTools from "./hooks/usePreventDevTools";
function App() {
  // todos = ہماری ٹوڈو لسٹ کا ڈیٹا
  // setTodos = اس لسٹ کو بدلنے/اپ ڈیٹ کرنے کا طریقہ

  const [todos, setTodos] = useState([]);
  // 🔹 ڈویلپر ٹولز روکنے والا ہُک استعمال کریں
  usePreventDevTools();

  // inputValue = انپٹ باکس میں جو لکھ رہے ہیں
  // setInputValue = انپٹ باکس میں ٹائپ کا ڈیٹا بدلنے کا طریقہ
  const [inputValue, setInputValue] = useState("");

  // 🔹 نیا ٹوڈو لسٹ میں شامل کرنے کا فنکشن
  const addTodo = () => {
    // اگر انپٹ خالی نہ ہو
    if (inputValue.trim() !== "") {
      // نیا ٹوڈو ایک آبجیکٹ ہے جس میں آئی ڈی اور ٹیکسٹ ہے
      const newTodo = {
        id: Date.now(), // ابھی کے وقت سے آئی ڈی بنا رہے ہیں
        text: inputValue.trim(), // انپٹ والا ٹیکسٹ
      };
      // اسپریڈ آپریٹر ...todos = پرانے ٹوڈوز سب لے آؤ
      // newTodo = نیا ٹوڈو بھی ساتھ شامل کرو
      // نتیجہ = پرانے + نیا ملا کر ایک نئی لسٹ
      setTodos([...todos, newTodo]);
      // انپٹ باکس خالی کر دو
      setInputValue("");

      // ✅ کامیابی کا میسج دکھاؤ
      Swal.fire({
        icon: "success",
        title: "ٹوڈو شامل ہو گیا!",
        text: "آپ کا نیا ٹوڈو لسٹ میں شامل کر دیا گیا ہے",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  // 🔹 ٹوڈو ڈیلیٹ کرنے کا فنکشن - SweetAlert کے ساتھ
  const deleteTodo = (id) => {
    // ڈیلیٹ ہونے والے ٹوڈو کو ڈھونڈو
    const todoToDelete = todos.find((todo) => todo.id === id);

    // SweetAlert سے کنفرمیشن پوچھو
    Swal.fire({
      title: "کیا آپ واقعی ڈیلیٹ کرنا چاہتے ہیں؟",
      text: `"${todoToDelete.text}" - اس ٹوڈو کو ڈیلیٹ کیا جا رہا ہے`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "جی ہاں، ڈیلیٹ کریں!",
      cancelButtonText: "منسوخ کریں",
      customClass: {
        confirmButton: "swal-confirm-btn",
        cancelButton: "swal-cancel-btn",
      },
    }).then((result) => {
      // اگر صارف نے کنفرم کیا
      if (result.isConfirmed) {
        // جس ٹوڈو کی آئی ڈی میچ نہ کرے اسے رہنے دو باقی سب ہٹا دو
        setTodos(todos.filter((todo) => todo.id !== id));

        // کامیابی کا میسج دکھاؤ
        Swal.fire({
          title: "ڈیلیٹ ہو گیا!",
          text: "آپ کا ٹوڈو کامیابی سے ڈیلیٹ ہو گیا",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  // 🔹 ایڈٹ شروع کرنے کا فنکشن - SweetAlert کے ساتھ
  const startEdit = (id, currentText) => {
    // SweetAlert سے نیا ٹیکسٹ پوچھو
    Swal.fire({
      title: "ٹوڈو ایڈٹ کریں",
      input: "text",
      inputValue: currentText, // پرانا ٹیکسٹ دکھاؤ
      inputPlaceholder: "نیا ٹوڈو لکھیں...",
      showCancelButton: true,
      confirmButtonText: "محفوظ کریں",
      cancelButtonText: "منسوخ کریں",
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      customClass: {
        confirmButton: "swal-confirm-btn",
        cancelButton: "swal-cancel-btn",
      },
      // انپٹ کی ویلیڈیشن چیک کرو
      preConfirm: (newText) => {
        if (!newText || newText.trim() === "") {
          Swal.showValidationMessage("براہ کرم ٹوڈو لکھیں");
          return false;
        }
        return newText.trim();
      },
    }).then((result) => {
      // اگر صارف نے محفوظ کیا
      if (result.isConfirmed) {
        const updatedText = result.value;
        // جس ٹوڈو کی آئی ڈی میچ کرے اس کا ٹیکسٹ بدل دو
        setTodos(
          todos.map((todo) =>
            todo.id === id ? { ...todo, text: updatedText } : todo
          )
        );

        // کامیابی کا میسج دکھاؤ
        Swal.fire({
          title: "کامیابی!",
          text: "ٹوڈو کامیابی سے اپ ڈیٹ ہو گیا",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  // 🔹 انٹر کی پریس کرنے پر ٹوڈو شامل کرنے کا فنکشن
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTodo(); // اگر انٹر دبایا تو addTodo کال کرو
    }
  };

  // 🔹 تمام ٹوڈوز ڈیلیٹ کرنے کا فنکشن
  const clearAllTodos = () => {
    // اگر کوئی ٹوڈو نہیں ہے تو کچھ نہ کرو
    if (todos.length === 0) return;

    // SweetAlert سے کنفرمیشن پوچھو
    Swal.fire({
      title: "کیا آپ واقعی سب ٹوڈوز ڈیلیٹ کرنا چاہتے ہیں؟",
      text: `آپ کے ${todos.length} ٹوڈوز ڈیلیٹ ہو جائیں گے`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "جی ہاں، سب ڈیلیٹ کریں!",
      cancelButtonText: "منسوخ کریں",
    }).then((result) => {
      // اگر صارف نے کنفرم کیا
      if (result.isConfirmed) {
        setTodos([]); // ساری لسٹ خالی کر دو
        Swal.fire({
          title: "سب ڈیلیٹ ہو گئے!",
          text: "آپ کے تمام ٹوڈوز ڈیلیٹ ہو گئے",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  // 🔹 اب ہم جو چیز نظر آئے گی وہ return میں ہے
  return (
    <div className="todo-app">
      <h1>
        <i className="fas fa-tasks"></i> میری ٹوڈو لسٹ
      </h1>

      {/* انپٹ باکس اور بٹن – نیا ٹوڈو لکھنے کے لیے */}
      <div className="add-todo">
        <input
          type="text"
          value={inputValue} // انپٹ کی ویلیو
          onChange={(e) => setInputValue(e.target.value)} // ٹائپ کرتے وقت ویلیو اپڈیٹ
          onKeyPress={handleKeyPress} // انٹر دبانے پر بھی addTodo
          placeholder="نیا ٹوڈو لکھیں..."
          className="todo-input"
        />
        <button onClick={addTodo} className="add-btn">
          <i className="fas fa-plus"></i> شامل کریں
        </button>
      </div>

      {/* ٹوڈو لسٹ کا سیکشن */}
      <div className="todo-list">
        {/* اگر لسٹ خالی ہو تو یہ پیغام دکھاؤ */}
        {todos.length === 0 ? (
          <div className="empty-message">
            <i className="fas fa-clipboard-list"></i>
            <p>ابھی تک کوئی ٹوڈو نہیں ہے</p>
            <small>اوپر والے باکس میں ٹوڈو لکھیں</small>
          </div>
        ) : (
          // ورنہ سارے ٹوڈوز دکھاؤ
          todos.map((todo) => (
            <div key={todo.id} className="todo-item">
              {/* ٹوڈو عام حالت میں دکھاؤ */}
              <div className="todo-content">
                <div className="todo-text-wrapper">
                  <i className="fas fa-sticky-note todo-icon"></i>
                  <span className="todo-text">{todo.text}</span>
                </div>
                <div className="todo-actions">
                  <button
                    onClick={() => startEdit(todo.id, todo.text)}
                    className="edit-btn"
                    title="ایڈٹ کریں"
                  >
                    <i className="fas fa-edit"></i>
                  </button>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="delete-btn"
                    title="ڈیلیٹ کریں"
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* نیچے اسٹیٹس بار اور کلئیر بٹن */}
      {todos.length > 0 && (
        <div className="footer">
          <div className="status-bar">
            <span>کل ٹوڈوز: {todos.length}</span>
          </div>
          <button onClick={clearAllTodos} className="clear-all-btn">
            <i className="fas fa-broom"></i> سب صاف کریں
          </button>
        </div>
      )}
    </div>
  );
}

// اپنی ایپ ایکسپورٹ کر رہے ہیں تاکہ چل سکے
export default App;

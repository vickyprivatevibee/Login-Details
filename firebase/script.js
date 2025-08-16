
// Import the functions you need
   import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
    import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-database.js";

    // Your web app's Firebase configuration
    const firebaseConfig = {
      apiKey: "AIzaSyAKKovVlI-qzIZQBpYvR4ZnvR6Sa8scE6I",
      authDomain: "im-vicky.firebaseapp.com",
      databaseURL: "https://im-vicky-default-rtdb.firebaseio.com",   // ✅ Add this from your DB
      projectId: "im-vicky",
      storageBucket: "im-vicky.appspot.com",                         // ✅ fixed
      messagingSenderId: "664438986650",
      appId: "1:664438986650:web:59245fa3d629adad2c0c23"
    };

    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    const db = getDatabase(app);

    // Event listener
    document.getElementById("submit").addEventListener("click", function (e) {
      e.preventDefault();

      set(ref(db, 'users/' + document.getElementById("name").value), {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value
      })
      .then(() => {
        alert("Data saved successfully!");
      })
      .catch((error) => {
        alert("Error: " + error);
      });
    });
 
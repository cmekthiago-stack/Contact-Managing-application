
    let contacts = [];

    // Show different sections
    function showAddContact() {
      hideAll();
      document.getElementById("add-contact-form").classList.remove("hidden");
      document.getElementById("name").focus();
    }

    function showDeleteContact() {
      hideAll();
      document.getElementById("delete-contact").classList.remove("hidden");
      renderDeleteList();
    }

    function showSearch() {
      hideAll();
      document.getElementById("search-contact").classList.remove("hidden");
      document.getElementById("search-input").focus();
    }

    function viewContacts() {
      hideAll();
      document.getElementById("view-contacts").classList.remove("hidden");
      renderContactsList(contacts);
    }

    function exitApp() {
      hideAll();
      document.getElementById("exit-message").classList.remove("hidden");
    }

    function backToMenu() {
      hideAll();
      document.getElementById("menu").classList.remove("hidden");
      clearMessages();
    }

    function hideAll() {
      const sections = ["menu", "add-contact-form", "delete-contact", "search-contact", "view-contacts", "exit-message"];
      sections.forEach(id => document.getElementById(id).classList.add("hidden"));
    }

    function clearMessages() {
      document.getElementById("add-message").innerHTML = "";
    }

    function saveContact() {
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const messageEl = document.getElementById("add-message");

      if (!name || !email) {
        showMessage(messageEl, "Please fill in both fields.", "error");
        return;
      }

      if (!email.includes("@") || !email.includes(".")) {
        showMessage(messageEl, "Please enter a valid email.", "error");
        return;
      }

      const contact = { name, email };
      contacts.push(contact);
      showMessage(messageEl, "Contact added successfully!", "success");

      document.getElementById("name").value = "";
      document.getElementById("email").value = "";

      setTimeout(() => {
        backToMenu();
      }, 1000);
    }

    function renderDeleteList() {
      const container = document.getElementById("delete-list");
      if (contacts.length === 0) {
        container.innerHTML = "<p>No contacts to delete.</p>";
        return;
      }

      let html = "<ul style='list-style: none; padding: 0;'>";
      contacts.forEach((contact, index) => {
        html += `
          <li style="padding: 10px; border-bottom: 1px solid #ddd; display: flex; justify-content: space-between; align-items: center;">
            <span><strong>${index + 1}:</strong> ${contact.name} (${contact.email})</span>
            <button class="delete" onclick="confirmDelete(${index})" style="padding: 5px 10px; font-size: 14px;">Delete</button>
          </li>`;
      });
      html += "</ul>";
      container.innerHTML = html;
    }

    function confirmDelete(index) {
      if (confirm(`Delete contact: ${contacts[index].name}?`)) {
        contacts.splice(index, 1);
        renderDeleteList();
        alert("Contact removed!");
      }
    }

  
    function renderContactsList(contactArray) {
      const container = document.getElementById(contactArray === contacts ? "contacts-list" : "search-results");
      container.innerHTML = "";

      if (contactArray.length === 0) {
        container.innerHTML = "<p>No contacts found.</p>";
        return;
      }

      contactArray.forEach(contact => {
        const div = document.createElement("div");
        div.className = "contact";
        div.innerHTML = `
          <h3>${contact.name}</h3>
          <p>${contact.email}</p>
        `;
        container.appendChild(div);
      });
    }

    function performSearch() {
      const query = document.getElementById("search-input").value.toLowerCase().trim();
      const results = contacts.filter(contact =>
        contact.name.toLowerCase().includes(query)
      );
      renderContactsList(results);
    }
    
    function showMessage(element, text, type) {
      element.textContent = text;
      element.className = "message " + type;
    }

    document.getElementById("menu").classList.remove("hidden");
var contactModal = document.getElementById("contactModal");
var totalContacts = document.getElementById("totalContacts");
var totalFavContacts = document.getElementById("totalFavContacts");
var totalEmergencyContacts = document.getElementById("totalEmergencyContacts");
var totalContactsSpan = document.getElementById("totalContactsSpan");
var addContactBtn = document.getElementById("addContactBtn");
var searchInput = document.getElementById("searchInput");
var callBtn = document.getElementById("callBtn");
var emailBtn = document.getElementById("emailBtn");
var favBtn = document.getElementById("favBtn");
var emergencyBtn = document.getElementById("emergencyBtn");
var editBtn = document.getElementById("editBtn");
var deleteBtn = document.getElementById("deleteBtn");
var emptyStateFav = document.getElementById("emptyStateFav");
var emptyStateEmergency = document.getElementById("emptyStateEmergency");
var smallEmergncyItem = document.getElementById("smallEmergncyItem");
var bigEmergencyItem = document.getElementById("bigEmergencyItem");
var smallFavItem = document.getElementById("smallFavItem");
var bigFavItem = document.getElementById("bigFavItem");
var submitModalBtn = document.getElementById("submitModalBtn");
var closeModalBtn = document.getElementById("closeModalBtn");
var cancelModalBtn = document.getElementById("cancelModalBtn");
var contactForm = document.getElementById("contactForm");
var avatarPreview = document.getElementById("avatarPreview");
var avatarInput = document.getElementById("avatarInput");
var avatarPath = document.getElementById("avatarPath");
var contactName = document.getElementById("contactName");
var contactPhone = document.getElementById("contactPhone");
var contactEmail = document.getElementById("contactEmail");
var contactAddress = document.getElementById("contactAddress");
var contactGroup = document.getElementById("contactGroup");
var contactNotes = document.getElementById("contactNotes");
var contactFavorite = document.getElementById("contactFavorite");
var contactEmergency = document.getElementById("contactEmergency");
var contactCardContainer = document.getElementById("contactCardContainer");

var currentSearch = "";

var contactList;

if (localStorage.getItem("contacts")) {
  contactList = JSON.parse(localStorage.getItem("contacts"));
  displayContact();
} else {
  contactList = [];
}







addContactBtn.addEventListener("click", function () {
  contactModal.classList.add("d-flex");
  contactModal.classList.remove("d-none");
});

closeModalBtn.addEventListener("click", function () {
  contactModal.classList.add("d-none");
  contactModal.classList.remove("d-flex");
  clearForm();
  currentUpdateIndex = null;
});
cancelModalBtn.addEventListener("click", function () {
  contactModal.classList.add("d-none");
  contactModal.classList.remove("d-flex");
  clearForm();
  currentUpdateIndex = null;
});

avatarInput.addEventListener("change", function () {
  var file = avatarInput.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function (e) {
    avatarPreview.innerHTML = `
    <img src="${e.target.result}" class="rounded-circle h-100 w-100 object-fit-cover">
  `;
  };
  reader.readAsDataURL(file);

  avatarPath.value = file.name;
  avatarPreview.innerHTML = `
    <img src="img/${avatarPath.value}" alt="sssss"
                                                class="rounded-circle h-100 w-100 object-fit-cover">
    
    
    `;
});

function addContact() {
  var contact = {
    userName: contactName.value,
    userPhone: contactPhone.value,
    userEmail: contactEmail.value,
    userAddress: contactAddress.value,
    userGroup: contactGroup.value,
    userNotes: contactNotes.value,
    userFav: contactFavorite.checked,
    userEmergency: contactEmergency.checked,
    userImage: avatarPath.value.replace("img/", ""),
  };
  console.log(contact);
  contactList.push(contact);
  console.log(contactList);
  localStorage.setItem("contacts", JSON.stringify(contactList));

  clearForm();
  displayContact();
}

function clearForm() {
  contactName.value = null;
  contactPhone.value = null;
  contactEmail.value = null;
  contactAddress.value = null;
  contactGroup.value = "";
  contactNotes.value = null;
  contactFavorite.checked = false;
  contactEmergency.checked = false;
  avatarPath.value = null;
  avatarPreview.innerHTML = renderAvatar();
  avatarInput.value = "";
  contactName.classList.remove("is-valid", "is-invalid");
  contactPhone.classList.remove("is-valid", "is-invalid");
  contactEmail.classList.remove("is-valid", "is-invalid");
}

function displayContact() {
  var cartona = ``;
  var found = false;
  if (contactList.length <= 0) {
    cartona = `
        
        <div class="col-12 text-center py-5">
                            <div class="d-flex align-items-center justify-content-center mx-auto mb-4 bg-secondary-subtle
                                     rounded-4" style="width: 80px; height: 80px;">
                                <i class="fas fa-address-book text-secondary fs-4"></i>
                            </div>
                            <p class="text-muted fw-semibold mb-1">No contacts found</p>
                            <p class="text-secondary small">
                                Click <strong>"Add Contact"</strong> to get started
                            </p>
                        </div>
        
        `;
  } else {
    for (var i = 0; i < contactList.length; i++) {
      var colors = getGroupColor(contactList[i].userGroup);
      if (!isMatch(contactList[i])) continue;
      found = true;
      cartona += `
      
 <div  class="col-md-6 col-lg-12 col-xl-6 mb-4">
                            <div class="contact-card">
                               
                                <div class="contact-card-header">
                                    <div class="d-flex align-items-start justify-content-start gap-3">
                                        <div class="position-relative flex-shrink-0  ">
                                         ${renderAvatar(
        contactList[i].userName,
        contactList[i].userImage
      )}
                                         ${contactList[i].userEmergency
          ? `   <div
                                                class="badge-icon badge-heart d-flex justify-content-center align-items-center rounded-circle">
                                                <i class="fas fa-heart-pulse"></i>
                                            </div>`
          : ""
        }
                                           ${contactList[i].userFav
          ? `
                                           
                                            <div
                                                class="badge-icon badge-star d-flex justify-content-center align-items-center rounded-circle">
                                                <i class="fas fa-star"></i>
                                            </div>
                                           `
          : ""
        }
                                        </div>
                                        <div class="flex-1 min-w-0 pt-1">
                                            <h3 class="contact-card-name truncate m-0 ">${highlight(
          contactList[i].userName
        )}</h3>
                                            <div class="d-flex align-items-center gap-2 mt-1">
                                                <div class="contact-card-phone-container flex-shrink-0">
                                                    <i class="contact-card-phone-icon fas fa-phone"></i>
                                                </div>
                                                <span class="contact-card-phone truncate">${highlight(
          contactList[i].userPhone
        )}</span>
                                            </div>
                                        </div>
                                    </div>

                                   
                                    <div class="contact-details">
                                       ${contactList[i].userEmail
          ? `
                                        <div class="contact-detail-item">
                                            <div
                                                class="contact-detail-icon-container d-flex align-items-center justify-content-center violet">
                                                <i class="contact-detail-icon violet fas fa-envelope"></i>
                                            </div>
                                            <span class="contact-detail-text truncate">${highlight(
            contactList[i].userEmail
          )}</span>
                                        </div>
                                       
                                       `
          : ""
        }

                                        ${contactList[i].userAddress
          ? `
                                        
                                        <div class="contact-detail-item">
                                            <div
                                                class="contact-detail-icon-container d-flex align-items-center justify-content-center emerald">
                                                <i class="contact-detail-icon emerald fas fa-location-dot"></i>
                                            </div>
                                            <span class="contact-detail-text truncate">${contactList[i].userAddress}</span>
                                        </div>
                                        `
          : ""
        }
                                    </div>

                                 <!-- Tags -->
                                  <div class="contact-tags ">
                                   ${contactList[i].userGroup
          ? `
                                        <span class="contact-tag d-inline-flex align-items-center" 
                                        style="background-color: ${colors.bg}; color: ${colors.text}; 
                                        border-color: ${colors.border};">${contactList[i].userGroup}
                                        </span>
                                        
                                        `
          : ""
        }
                                          ${contactList[i].userEmergency
          ? `<span class="contact-emergency d-inline-flex align-items-center  ">
                                                 <i class="fas fa-heart-pulse "></i>
                                                 Emergency
                                               </span>`
          : ""
        }
                                    </div>
                                </div>

                             
                                <div class="contact-card-actions">
                                    <div class="action-buttons-left">
                                        <a href="tel:${contactList[i].userPhone
        }" id="callBtn" class="action-button call" title="Call">
                                            <i class="fas fa-phone"></i>
                                        </a>

                                       ${contactList[i].userEmail
          ? `
                                        <a href="mailto:${contactList[i].userEmail}" class="action-button email" id="emailBtn" title="Email">
                                            <i class="fas fa-envelope"></i>
                                        </a>
                                       `
          : ""
        }
                                    </div>
                                    <div class="action-buttons-right">
                                        <button class="action-button favorite" id="favBtn" onclick="toggleFav(${i})" title="Favorite">
                                            <i class="${contactList[i].userFav
          ? "fas text-warning fa-star"
          : "far fa-star"
        }"></i>
                                        </button>
                                        <button class="action-button emergency"id="emergncyBtn" onclick="toggleEmr(${i})" title="Emergency">
                                            <i class="${contactList[i].userEmergency
          ? "fas fa-heart-pulse text-danger"
          : " far fa-heart"
        }"></i>
                                        </button>
                                        <button class="action-button edit" id="editBtn" onclick="prepareDataForUpdate(${i})" title="Edit">
                                            <i class="fas fa-pen"></i>
                                        </button>
                                        <button class="action-button delete" id="deleteBtn" onclick="deleteContact(${i})" title="Delete">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>

                        </div>
      
      `;
    }
    if (currentSearch && !found) {
      cartona = `
            <div class="col-12 text-center py-5">
                            <div class="d-flex align-items-center justify-content-center mx-auto mb-4 bg-secondary-subtle
                                     rounded-4" style="width: 80px; height: 80px;">
                                <i class="fas fa-address-book text-secondary fs-4"></i>
                            </div>
                            <p class="text-muted fw-semibold mb-1">No contacts found</p>
                            <p class="text-secondary small">
                                 <strong>"Search again"</strong> to get started
                            </p>
                        </div>
            `;
    }
  }
  contactCardContainer.innerHTML = cartona;
  updateContactCount();
  updateFavoriteSidebar();
  updateEmergencySidebar();
}

function deleteContact(index) {
  console.log(index);
  const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-danger me-3 fs-6",
      cancelButton: "btn btn-secondary fs-6",
    },
    buttonsStyling: false,
  });
  swalWithBootstrapButtons
    .fire({
      title: "Delete Contact?",
      text: `Are you sure you want to delete ${contactList[index].userName}? This action cannot be undone.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
      reverseButtons: false,
    })
    .then((result) => {
      if (result.isConfirmed) {
        //1 remove obj depend index from array
        // 0 1 2 3
        contactList.splice(index, 1);
        // 2 -localstorage
        localStorage.setItem("contacts", JSON.stringify(contactList));
        //call 3la display
        displayContact();
        Swal.fire({
          title: "Deleted!",
          text: "contact  has been deleted.",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    });
}



var currentUpdateIndex = null;
function prepareDataForUpdate(updateIndex) {
  // console.log(updateIndex);
  currentUpdateIndex = updateIndex;
  var contacts = contactList[updateIndex];
  console.log(contacts);

  contactName.value = contacts.userName;
  contactPhone.value = contacts.userPhone;
  contactEmail.value = contacts.userEmail;
  contactAddress.value = contacts.userAddress;
  contactGroup.value = contacts.userGroup;
  contactNotes.value = contacts.userNotes;
  contactEmergency.checked = contacts.userEmergency;
  contactFavorite.checked = contacts.userFav;
  avatarPath.value = contacts.userImage || "";
  contactModal.classList.add("d-flex");
  contactModal.classList.remove("d-none");

  if (contacts.userImage) {
    avatarPreview.innerHTML = `<img src="img/${contacts.userImage.replace("img/", "")}">
        `;
  } else if (contacts.userName) {
    var inititals = contacts.userName
      .trim()
      .split(" ")
      .map((w) => w[0].toUpperCase())
      .slice(0, 2)
      .join("");
    avatarPreview.innerHTML = inititals;
  } else {
    avatarPreview.innerHTML = renderAvatar();
  }
}

function sendUpdatedData() {
  if (currentUpdateIndex === null) return;

  contactList[currentUpdateIndex] = {
    userName: contactName.value,
    userPhone: contactPhone.value,
    userEmail: contactEmail.value,
    userAddress: contactAddress.value,
    userGroup: contactGroup.value,
    userNotes: contactNotes.value,
    userFav: contactFavorite.checked,
    userEmergency: contactEmergency.checked,
    userImage: avatarPath.value.replace("img/", ""),
  };
  localStorage.setItem("contacts", JSON.stringify(contactList));
  displayContact();
  clearForm();
  currentUpdateIndex = null;
}

submitModalBtn.addEventListener("click", function (e) {
  e.preventDefault();
  if (!validateContactInputs()) return;
  if (currentUpdateIndex === null) {
    addContact();
    updateEmergencySidebar();
    updateFavoriteSidebar();
    contactModal.classList.add("d-none");
    contactModal.classList.remove("d-flex");
    Swal.fire({
      title: "Added!",
      text: "Contact has added successfully!",
      icon: "success",
      timer: 2000,
      showConfirmButton: false,
    });
  } else {
    sendUpdatedData();
    updateEmergencySidebar();
    updateFavoriteSidebar();
    contactModal.classList.add("d-none");
    contactModal.classList.remove("d-flex");
    Swal.fire({
      title: "Updated!",
      text: "Contact has updated successfully!",
      icon: "success",
      timer: 2000,
      showConfirmButton: false,
    });
  }
});

function highlight(text) {
  if (!currentSearch || !text) return text || "";
  var index = text.toLowerCase().indexOf(currentSearch.toLowerCase());
  if (index === -1) return text;
  var before = text.slice(0, index);
  var match = text.slice(index, index + currentSearch.length);
  //                      0       0 + 2 = 0,2
  var after = text.slice(index + currentSearch.length);

  return (
    before + '<span class = "search-highlight">' + match + "</span>" + after
  );
}

searchInput.addEventListener("input", function () {
  currentSearch = searchInput.value.trim().toLowerCase();
  displayContact();
});

function isMatch(contact) {
  if (!currentSearch) return true;
  return (
    (contact.userName || "").toLowerCase().includes(currentSearch) ||
    (contact.userEmail || "").toLowerCase().includes(currentSearch) ||
    (contact.userPhone || "").toLowerCase().includes(currentSearch)
  );
}


function getGroupColor(group) {
  var colors = {
    family: { bg: "#cfe8ff", text: "#1e40af", border: "#93c5fd" },
    friends: { bg: "#d1fae5", text: "#065f46", border: "#6ee7b7" },
    work: { bg: "#ede9fe", text: "#5b21b6", border: "#c4b5fd" },
    school: { bg: "#fef3c7", text: "#b45309", border: "#fde68a" },
    other: { bg: "#f3f4f6", text: "#374151", border: "#d1d5db" },
  };

  return colors[group?.toLowerCase()] || colors["other"];
}

function updateContactCount() {
  totalContacts.innerHTML = contactList.length;
  totalContactsSpan.innerHTML = contactList.length;
}



function updateFavoriteSidebar() {
  bigFavItem.innerHTML = "";
  var hasFavorite = false;
  var favCount = 0;
  var favBox;
  for (var i = 0; i < contactList.length; i++) {
    var contact = contactList[i];
    if (contact.userFav) {
      hasFavorite = true;
      favCount++;
      favBox = `
          <div class="col-12">
                                    <div id="smallFavItem"
                                        class="contact-item d-flex justify-content-between align-items-center gap-3 p-2 rounded-3 mb-3">
                                        <div class="flex-shrink-0">
                                          ${renderAvatar(
        contact.userName,
        contact.userImage
      )}
                                        </div>
                                        <div class="flex-grow-1 text-truncate">
                                            <h4 class="mb-0 fw-medium text-dark small text-truncate">${contact.userName
        }</h4>
                                            <p class="mb-0 text-muted small text-truncate">${contact.userPhone
        }</p>
                                        </div>
                                        <a href="tel:${contact.userPhone}"
                                            class="call-btn d-flex align-items-center justify-content-center flex-shrink-0">
                                            <i class="fas fa-phone"></i>
                                        </a>
                                    </div>
                                </div>
        
        `;
      bigFavItem.innerHTML += favBox;
    }
  }
  totalFavContacts.innerHTML = favCount;
  if (!hasFavorite) {
    bigFavItem.innerHTML = `
        <div class="col-12">
                                    <div id="emptyStateFav" class="empty-state">
                                        <p class="text-muted mb-0">No favorites yet</p>
                                    </div>
                                </div>
        
        `;
  }
}

function toggleFav(index) {
  contactList[index].userFav = !contactList[index].userFav;
  localStorage.setItem("contacts", JSON.stringify(contactList));
  displayContact();
  updateFavoriteSidebar();
}

function updateEmergencySidebar() {
  bigEmergencyItem.innerHTML = "";
  var hasEmergency = false;
  var EmergencyCount = 0;
  var Emergencybox;
  for (var i = 0; i < contactList.length; i++) {
    var contact = contactList[i];
    if (contact.userEmergency) {
      hasEmergency = true;
      EmergencyCount++;
      Emergencybox = `
       <div class="col-12">
                                    <div id="smallEmergncyItem"
                                        class="contact-item-emergency  d-flex align-items-center gap-3 p-2 rounded-3">
                                        <div class="flex-shrink-0">
                                           ${renderAvatar(
        contact.userName,
        contact.userImage
      )}
                                        </div>
                                        <div class="flex-grow-1 text-truncate">
                                            <h4 class="mb-0 fw-medium text-dark small text-truncate">${contact.userName
        }</h4>
                                            <p class="mb-0 text-muted small text-truncate">${contact.userPhone
        }</p>
                                        </div>
                                        <a href="tel:${contact.userPhone}"
                                            class="call-btn-emergency call-btn-rose d-flex align-items-center justify-content-center flex-shrink-0">
                                            <i class="fas fa-phone"></i>
                                        </a>
                                    </div>
                                </div>
        
        `;
      bigEmergencyItem.innerHTML += Emergencybox;
    }
  }
  totalEmergencyContacts.innerHTML = EmergencyCount;
  if (!hasEmergency) {
    bigEmergencyItem.innerHTML = `
       <div class="col-12">
                                    <div id="emptyStateEmergency" class="empty-state">
                                        <p class="text-muted mb-0">No emergency contacts</p>
                                    </div>
                                </div>
        
        `;
  }
}

function toggleEmr(index) {
  contactList[index].userEmergency = !contactList[index].userEmergency;
  localStorage.setItem("contacts", JSON.stringify(contactList));
  displayContact();
  updateEmergencySidebar();
}

function renderAvatar(name = "", imagePath = "") {
  // img
  if (imagePath) {
    return `
    <img src="img/${imagePath}" alt="Avatar"
    class="contact-card-avatar object-fit-cover">
  `;
  }

  // string

  if (name && name.trim() !== "") {
    var inititals = name
      .trim()
      .split(" ")
      .map((w) => w[0].toUpperCase())
      .slice(0, 2)
      .join("");
    var color = getColorByName(name);
    return `
      
       <div class="contact-card-avatar d-flex align-items-center justify-content-center text-white fw-bold" style="background: linear-gradient(135deg,${color.from},${color.to});">
        ${inititals}
                    </div>
      
      `;
  }
  return `
   <div class="contact-card-avatar d-flex align-items-center justify-content-center ">
        <i class="fas fa-user"></i>
                    </div>
      
  `;
}
function getAvatarColors() {
  return [
    { from: "#3b82f6", to: "#2563eb" }, // blue
    { from: "#8b5cf6", to: "#6d28d9" }, // violet
    { from: "#10b981", to: "#0d9488" }, // emerald
    { from: "#f43f5e", to: "#db2777" }, // rose
    { from: "#f59e0b", to: "#ea580c" }, // amber
    { from: "#06b6d4", to: "#2563eb" }, // cyan
    { from: "#6366f1", to: "#8b5cf6" }, // indigo
    { from: "#d946ef", to: "#ec4899" }, // fuchsia
  ];
}

function getColorByName(name) {
  var colors = getAvatarColors();
  var index = name.length % colors.length;
  return colors[index];
}



var validateRules = {
  name: {
    regex: /^[a-zA-Z\u0600-\u06FF\s]{2,50}$/,
    errorId: "contactNameError",
    message: "Name should contain only letters (2–50 characters)",
  },
  phone: {
    regex: /^(01|(\+20|0020|20)1)[0125][0-9]{8}$/,
    errorId: "contactPhoneError",
    message: "Please enter a valid Egyptian phone number",
  },
  email: {
    regex: /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/,
    errorId: "contactEmailError",
    message: "Please enter a valid email address",
    optional: true,
  },
};


function showValid(input, errorId) {
  var error = document.getElementById(errorId);
  input.classList.add("is-valid");
  input.classList.remove("is-invalid");
  error.classList.add("d-none");
}
function showInvalid(input, errorId) {
  var error = document.getElementById(errorId);
  input.classList.add("is-invalid");
  input.classList.remove("is-valid");
  error.classList.remove("d-none");
}

function validateField(input, rule) {
  var value = input.value.trim();
  var errorEl = document.getElementById(rule.errorId);


  if (!value && rule.optional) {
    input.classList.remove("is-valid", "is-invalid");
    errorEl.classList.add("d-none");
    return true;
  }

  if (!value && !rule.optional) {
    showInvalid(input, rule.errorId);
    return false;
  }

  if (!rule.regex.test(value)) {
    showInvalid(input, rule.errorId);
    return false;
  }

  showValid(input, rule.errorId);
  return true;
}

contactName.addEventListener("input", function () {
  console.log(validateField(contactName, validateRules.name));
  ;
});
contactPhone.addEventListener("input", function () {
  validateField(contactPhone, validateRules.phone);
});
contactEmail.addEventListener("input", function () {
  validateField(contactEmail, validateRules.email);
});

function validateContactInputs() {
  const isNameValid = validateField(contactName, validateRules.name);
  const isPhoneValid = validateField(contactPhone, validateRules.phone);
  const isEmailValid = validateField(contactEmail, validateRules.email);

  if (!isNameValid) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: validateRules.name.message,
      customClass: { container: "swal-container" },
    });
    contactName.focus();
    return false;
  }

  if (!isPhoneValid) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: validateRules.phone.message,
      customClass: { container: "swal-container" },
    });
    contactPhone.focus();
    return false;
  }

  if (!isEmailValid) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: validateRules.email.message,
      customClass: { container: "swal-container" },
    });
    contactEmail.focus();
    return false;
  }
  // Check duplicate phone
  if (isPhoneDuplicate(contactPhone.value, currentUpdateIndex)) {
    showInvalid(contactPhone, "contactPhoneError");
    Swal.fire({
      icon: "error",
      title: "Duplicate Phone",
      text: "This phone number already exists",
      customClass: { container: "swal-container" },
    });
    contactPhone.focus();
    return false;
  }

  return true;
}

function normalizeEgyptianPhone(phone) {
  phone = phone.replace(/\D/g, "");

  if (phone.startsWith("20")) {
    phone = "0" + phone.slice(2);
  }

  if (phone.startsWith("0020")) {
    phone = "0" + phone.slice(4);
  }

  return phone;
}

function isPhoneDuplicate(phone, ignoreIndex) {
  const normalizedInput = normalizeEgyptianPhone(phone);

  for (var i = 0; i < contactList.length; i++) {
    if (i === ignoreIndex) continue;

    const normalizedStored = normalizeEgyptianPhone(contactList[i].userPhone);

    if (normalizedStored === normalizedInput) {
      return true;
    }
  }
  return false;
}

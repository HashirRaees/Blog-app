var students = [];

function signup() {
  //repeatedAction();
  var firstName = document.getElementById("fName").value;
  var lastName = document.getElementById("lName").value;
  var email = document.getElementById("email").value;
  var errormsg = document.getElementById("error-msg");
  var password = document.getElementById("password").value;
  var users = window.localStorage.getItem("data");
  users = JSON.parse(users);
  // console.log(users);
  if (users) {
    for (let i = 0; i < users.length; i++) {
      if (users[i].email === email) {
        errormsg.textContent = "❌ Email already exists";
        return;
      }
    }
  }

  var stdData = {
    firstName: firstName, // if the key and value are same so no need to reuse with property declartion
    lastName: lastName, //if we use spaces in the name so implement "" or ''
    email,
    password,
  };

  students.push(stdData);
  window.localStorage.setItem("data", JSON.stringify(students));
  alert("Signed up Successfully");
  window.location.href = "login.html";
}

const login = () => {
  var loginEmail = document.getElementById("loginEmail").value;
  var loginPassword = document.getElementById("loginPassword").value;
  var errormsg = document.getElementById("error-msg");
  var getData = window.localStorage.getItem("data");

  getData = JSON.parse(getData);
  // console.log(getData[0].firstName);
  for (var i = 0; i <= getData.length; i++) {
    // console.log(getData[i]);
    if (
      getData[i].email === loginEmail &&
      getData[i].password === loginPassword
    ) {
      // console.log(getData[i]);
      window.localStorage.setItem(
        "currentUser",
        JSON.stringify({ validUser: getData[i] })
      );
      window.location.href = "home.html";
    }

    // show error if user enter wrong email
    var currentUser = window.localStorage.getItem("currentUser");
    currentUser = JSON.parse(currentUser);
    if (getData[i].email != currentUser && getData[i].password != currentUser) {
      errormsg.textContent = "❌ Enter correct email or password";
    }

    // show error if a user is not present in the storage
    else if (
      getData[i].email != loginEmail &&
      getData[i].password != loginPassword
    ) {
      errormsg.textContent = "❌ User not found";
    }
  }
};

function getUser() {
  let user = window.localStorage.getItem("currentUser");
  user = JSON.parse(user);

  let leftdiv = document.getElementById("left");
  let rightdiv = document.getElementById("right");

  leftdiv.innerHTML = user.validUser.firstName;
  rightdiv.innerHTML = user.validUser.lastName;
}

var blogs = [];

function addPost() {
  var author = document.getElementById("author").value;
  var blogTitle = document.getElementById("blogTitle").value;
  var blogDate = document.getElementById("blogDate").value;
  var blogContent = document.getElementById("blogContent").value;

  // saving the blog details in local storage
  var blogData = {
    author,
    blogTitle,
    blogDate,
    blogContent,
  };
  blogs.push(blogData);
  window.localStorage.setItem("Blogs", JSON.stringify(blogs));

  let getBlog = window.localStorage.getItem("Blogs");
  getBlog = JSON.parse(getBlog);
  console.log(getBlog.author);

  // rendering the blog
  var authorName = document.getElementById("authorName");
  var postTitle = document.getElementById("postTitle");
  var postContent = document.getElementById("postContent");
  var postDate = document.getElementById("postDate");

  authorName.innerHTML = author;
  postTitle.innerHTML = blogTitle;
  postContent.innerHTML = blogContent;
  postDate.innerHTML = blogDate;
}

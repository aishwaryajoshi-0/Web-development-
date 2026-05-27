export const labs = [
  {
  id: 1,
  title: "Write an HTML code for the following snapshot.",
  tech: "HTML",
  description: "Create a webpage layout using HTML elements.",

  code: `
<!DOCTYPE html> 
<html>  
<head> 
<title>Basic information</title> 
</head> 
<body> 
<form style="background-color: #ceb5de; padding: 10px"> 
<fieldset style="background-color: #ceb5de; margin-bottom: 20px"> 
<legend>Basic Information</legend><br><br> 
<label for="fname">Full Name:</label> 
<input type="text" id="fname" name="fname"><br><br> 
<label for="dob">Birth Date:</label> 
<input type="text" id="dob" name="dob"><br><br> 
<label> Gender:</label> 
<input type="radio" id="male" name="gender"> Male 
<input type="radio" id="female" name="gender"> Female<br><br> 
<label for="address">Address:</label> 
<input type="text" id="address" name="address"><br><br>  
<label for="phonenumber">Phone Number:</label> 
<input type="tel" id="phonenumber" name="phonenumber"><br><br> 
</fieldset> 
<fieldset> 
<legend>Extra Information</legend><br><br> 
<label> Interests:</label> 
<input type="checkbox" id="books" name="interests"> Books 
<input type="checkbox" id="Movie" name="interests"> Movies 
<input type="checkbox" id="Videogames" name="interests"> Videogames<br><br>
<label> Favorite Color:</label> 
<input type="color" id="favoritecolor" name="favoritecolor"><br><br>   
</form> 
</body>
</html> 
`,

output: `
<div style="text-align:center;">

  <img
    src="/images/1.png"
    width="500"
    style="border-radius:20px;"
  />

</div>
`,

  explanation:
    "This practical demonstrates the basic structure of an HTML webpage."
},
  


  {
    id: 2,
    title: "Using table-related tags, align the images with hyperlinks.",
    tech: "HTML",
    description: "Align images with hyperlinks using HTML table tags."
  },

  {
    id: 3,
    title: "Demonstrate the use of following HTML5 tags.",
    tech: "HTML",
    description: "Showcase the use of various HTML5 tags in a webpage."
  },

  {
    id: 4,
    title: "Design an HTML page to create different types of lists.",
    tech: "HTML",
    description: "Create ordered, unordered, and nested lists using HTML."
  },

  {
    id: 5,
    title:
      "Create a customer profile webpage for hotel data entry including Name, Address, Age, Gender, Room Type, and Payment Method.",
    tech: "HTML",
    description: "Design a customer profile form for hotel management."
  },

  {
    id: 6,
    title:
      "Create a webpage to demonstrate hyperlink styling with different colors and without underline.",
    tech: "CSS",
    description: "Style hyperlinks using CSS properties."
  },

  {
    id: 7,
    title: "Create box shadow and text shadow effects using CSS3.",
    tech: "CSS",
    description: "Apply visual effects with box-shadow and text-shadow."
  },

  {
    id: 8,
    title:
      "Create a newspaper-style webpage layout using multiple columns.",
    tech: "CSS",
    description: "Design a multi-column newspaper layout using CSS."
  },

  {
    id: 9,
    title:
      "Demonstrate all CSS position properties including static, relative, absolute, fixed, and sticky.",
    tech: "CSS",
    description: "Show the behavior of different CSS position properties."
  },

  {
    id: 10,
    title: "JavaScript Calculator",
    tech: "JavaScript",
    description: "Build an interactive calculator using JavaScript."
  },

  {
    id: 11,
    title: "React Todo App",
    tech: "React",
    description: "Develop a task management application using React."
  },

  {
    id: 12,
    title: "PHP Login Form",
    tech: "PHP",
    description: "Create a simple authentication form using PHP."
  }
];

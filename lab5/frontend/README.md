# frontend
npm create vite@latest
1. project = .
2. choose react
3. then javascript
4. select Es lint
5. enter yes

# React using Vite
1. stop the server(ctrl +c)
2. run the server
 >npm run dev

 # React Components
 1. js function that must return html contents
 2. file must be saved with .jsx
 3. filename must start with capital letter
 eg. App,Book,User,Product,ProductList
 4. component can be called as html tags
 eg <App/> <Book/>, <User/> <Product/> <ProductList/>
 5. must be closed during rendering


 useState will return two things 
 1. variable 
 2. a function(the function can be used to update variables value)8
 it is a function that is available in react and it takes default value of variables

# useState
 It is a function of react package that will manage page state. State means update on page(html of anything like button click,validation error, variable value change,etc).
 1. a variable 
 2. function

 # useEffect
 It is a function in react package that wiil automatically some codes after page load. It also contain a dependency array that will also tell how many times use effect will execute if it is blank then it execute only once.
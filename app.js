const element1 = React.createElement("h1",{id:"first",className:"rahul",style:{color:"red", backgroundColor:"black"}},"Hellow Coder Army");

const element2 = React.createElement("h1",{id:"second",className:"rahul",style:{color:"red", backgroundColor:"black"}},"Kese Ho aap log");

const div1 = React.createElement("div",{},[element1,element2]);


const Reactroot = ReactDOM.createRoot(document.getElementById('root'));
// Reactroot.render(element1);
// Reactroot.render(element2);

Reactroot.render(div1);
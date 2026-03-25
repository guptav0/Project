function Sidebar(props){
return <div>
<ul>
 {props.menuItems.map((item, index) => (<li key={index}>{item}</li>))}
</ul>
</div>

}
export default Sidebar
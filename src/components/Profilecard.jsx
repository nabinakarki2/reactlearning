const Profilecard = ({title,description,feature,imageURL}) => {
    
  return (
    <div>
        <div>Title: {title}</div>
        <div>Description: {description}</div>
        <div>Feature: {feature}</div>
        <div > <img src={imageURL}/></div>
     
    </div>
  )
}

export default Profilecard
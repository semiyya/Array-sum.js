function negativeTopositive(array)
{
    for(let i=0;i<array.length;i++)
    {
        if(array[i]<0)
        {
           array[i]=Math.abs(array[i]);
             
           
        }
        
    }
    return array;
     
    
}
let array=[2,-4,6,-3,-8];
console.log(negativeTopositive(array));
function createCounter(init)
{
    let value=init;
    return{
        increment:function()
        {
            ++value;
            console.log(value);
            
        },
        decrement:function()
        {
            --value;
            console.log(value);
        },
        reset:function()
        {
            value=init
            console.log(value);
        }
    };
}
const counter = createCounter(5);
counter.increment();
counter.reset(); 
counter.decrement(); 


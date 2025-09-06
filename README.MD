## Firstly We'll talk about our app.jsx page----
There we are just calling the product 

## let's see what happening inside the product

we are using usefetch function to fetch on a url - https://api.escuelajs.co/api/v1/products

then we are also tackeling with loading, error which we delared at the same time while fetching 

### How the products component works

The `products` component uses the custom `useFetch` hook to get product data from the api. 
it manages three states: `loading`, `error`, and `data`.

- if `loading` is true, it shows a loading message.
- if there's an `error`, it displays the error.
- when data is available, it renders a grid of product cards. Each card shows the product image, title, and price.

this approach keeps the ui responsive and handles api states eficiently.




# usefetch hook

this file is a custom react hook for fetching data from any api url. it helps to manage data, loading and error states in a simple way.

## how it works

- first we import usestate, useeffect, and usecallback from react.
- we create 3 state variables:  
  - data to store the responce from api  
  - loading to check if the request is still happening  
  - error to store any error messsage  

## fetchdata function

- fetchdata is an async function wrapped with usecallback so it only changes when url changes.  
- inside fetchdata:  
  - set loading true and error null  
  - call fetch with the given url  
  - if the responce is not ok, throw error  
  - parse the json data and set it in state  
  - catch any error and set it to error state  
  - finally set loading to false  

## useeffect

- we use `useeffect` to call `fetchdata` whenever the url changes.  

## return value

- the hook returns `{ data, loading, error }` so any component can use it to handle api calls easily.  

## usage

this file only defines the hook. to use it you need to import it in another component, call it with a url, and then check for loading, error or data.



like this we write the codes


import MenuItem from './MenuItem';
import {fetchData} from '../../services/Fetch';
import './Menu.css'

import { useLoaderData } from'react-router-dom';

function RecipeList() {
  const menu = useLoaderData();

 

  return (
    <div className='background'>
      <h2>Recipe List</h2>
      <ul className='grid'>
        {menu.map((recipe) => (
          <MenuItem key={recipe.id} recipe={recipe} />
          
        ))}
      </ul>
    </div>
  );
}
export async function loader() {
  const menu = await fetchData();
  return menu;
}

export default RecipeList;

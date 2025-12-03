
import './App.css';
import FocusInput from './Components/FocusInput';
import ToggleMessage from './Components/ToggleMessage';
import UserLists from './Components/UserLists';

function App() {
  return (
    <div className="App">
      <ToggleMessage/>
      <UserLists/>
      <FocusInput/>
    </div>
  );
}

export default App;

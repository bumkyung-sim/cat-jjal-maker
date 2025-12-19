import logo from './logo.svg';
import React from 'react';
import Title from './components/Title';
import './App.css';

const jsonLocalStorage = {
      setItem: (key, value) => {
        localStorage.setItem(key, JSON.stringify(value));
      },
      getItem: (key) => {
        return JSON.parse(localStorage.getItem(key));
      },
    };
    
    const fetchCat = async (text) => {
      const OPEN_API_DOMAIN = "https://cataas.com";
      const response = await fetch(`${OPEN_API_DOMAIN}/cat/says/${text}?json=true`);
      const responseJson = await response.json();
      return `${OPEN_API_DOMAIN}/cat/${responseJson.id}/says/${text}`; // NOTE: API 스펙 변경으로 강의 영상과 다른 URL로 변경했습니다.
    };
    const catItem = (
      <li>
        <img src="https://cataas.com/cat/HSENVDU4ZMqy7KQ0/says/react" />
      </li>
    );



    const Form = ({updateMainCat}) => {
      const includesHangul = (text) => /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/i.test(text);
      const [value, setValue] = React.useState('');
      const [errorMessage, setErrorMessage] = React.useState('')
      
      function handleInputChange(e){
        const userValue = e.target.value
        setErrorMessage('')
        if(includesHangul(userValue)){
          setErrorMessage('한글은 입력할 수 없습니다.')
        }
       setValue(userValue.toUpperCase())

      }

      function handleSubmit(e){
        e.preventDefault();
        setErrorMessage('')
        if(value == ''){
          setErrorMessage('빈값으로 만들수 없습니다.');
          return;
        }
        updateMainCat(value);
      }

      return (
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="영어 대사를 입력해주세요"  onChange={handleInputChange} value={value}/>
          <button type="submit">생성</button>
          <p style={{color:'red'}}>{errorMessage}</p>
          </form>
      )
    }

    function CatItem(porps) {
      
      return (
        <li>
          <img src={porps.img} style={{ width: '150px' }} />
        </li>
      );
    }
   
    function Favorites({favorites}) {
      if(favorites.length == 0){
        return<div> 사진 위 하트를 눌러 고양이 사진을 저장해 봐요</div>
      }

      return (
        <ul className="favorites">
          {favorites.map((cat) => <CatItem img={cat} key={cat} />)}
        </ul>
      );
    }

    const MainCard = ({ img, onhandleHeartClick, alreadFavorite }) => {
      
     const headerIcon = alreadFavorite ? "💖" : "🤍"
      return (
        <div className="main-card" >
          <img src={img} alt="고양이" width="400" />
          <button onClick={onhandleHeartClick} >{headerIcon}</button>
        </div >
      )

    }

    const App = (props) =>{
      const CAT1 = "https://cataas.com/cat/HSENVDU4ZMqy7KQ0/says/react";
      const CAT2 = "https://cataas.com/cat/BxqL2EjFmtxDkAm2/says/inflearn";
      const CAT3 = "https://cataas.com/cat/18MD6byVC1yKGpXp/says/JavaScript";

      
      const [counter, setCouter] = React.useState( () =>{return jsonLocalStorage.getItem("counter")});
      
      const [mainCatImg, setMainCatImg] = React.useState(CAT1);
      const [favorites, setFavorites] = React.useState( () =>{ return jsonLocalStorage.getItem("faverites") || []});

      

      function handleHeartClick() {
        const nextFaverites = [...favorites,mainCatImg]
        setFavorites(nextFaverites)
        jsonLocalStorage.setItem('faverites',nextFaverites)
        
      }

      const alreadFavorite = favorites.includes(mainCatImg)

      async function setInitialCat() {
          const newCat = await fetchCat('first cat');
          setMainCatImg(newCat)
      }
      React.useEffect(() => {
        setInitialCat()
      },[])

      async function updateMainCat(value) {
        
        setCouter(counter + 1)
        
        
        setCouter((prev) => {
          const nextCounter = prev + 1
          jsonLocalStorage.setItem('counter',nextCounter);
          return nextCounter
        })
        

      }
      
      return (
      <div>
        <Title >{counter==null ? '' : counter+'번째 '} 고양이 가라사대</Title>
        <Form updateMainCat = {updateMainCat}/>
        <MainCard img={mainCatImg} onhandleHeartClick={handleHeartClick} alreadFavorite ={alreadFavorite}/>
        <Favorites favorites ={favorites}/>
      </div>
      );
      
    }
    

export default App;

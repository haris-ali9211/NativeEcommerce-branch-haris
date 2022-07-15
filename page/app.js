// import './App.css';
// import React, { useEffect, useState } from 'react';
// import axios from 'axios'
// import image1 from './img/p21533561_b_v9_aa.jpg'
// import File from './file';


// function App() {

//   const [apiData, setapiData] = useState();
//   const [filterapi, setfilterapi] = useState();
//   console.log("🚀 ~ file: App.js ~ line 12 ~ App ~ filterapi", filterapi)

//   const form = document.getElementById("form");
//   const search = document.getElementById("search");

//   const [state, setState] = useState({
//     value: '',
//     show: ''
//   });
//   console.log("🚀 ~ file: App.js ~ line 40 ~ App ~ state", state)

//   const handleChange = (e) => {
//     setState({ value: e.target.value })
//   }

//   const submit = (e) => {
//     e.preventDefault()
//     setState({ show: state.value })
//   }

//   // console.log("🚀 ~ file: App.js ~ line 9 ~ App ~ apiData", apiData)

//   const Image_path = 'https://image.tmdb.org/t/p/w1280';
//   const SEARCH_URL = 'https://api.themoviedb.org/3/search/movie?api_key=fbffc89359898a66e6ba200f3e92b611&query="';

//   useEffect(() => {

//     const getProducts = async () => {
//       try {
//         // const res = await axios.get("https://api.themoviedb.org/3/search/movie?api_key=D3fd2be6f0c70a2a598f084ddfb75487c&query=");
//         const res = await axios.get("https://api.themoviedb.org/3/discover/movie?sort_bypopularity.desc&api_key=fbffc89359898a66e6ba200f3e92b611");
//         setapiData(res.data)
//         // console.log("🚀 ~ file: App.js ~ line 30 ~ getProducts ~ res.data", res.data)
//       }
//       catch (err) {
//         console.log(err)
//       }
//     };
//     getProducts();
//   }, [])

//   useEffect(() => {

//     const filteredProduct = async () => {
//       try {
//         // const res = await axios.get("https://api.themoviedb.org/3/search/movie?api_key=D3fd2be6f0c70a2a598f084ddfb75487c&query=");
//         const res = await axios.get(SEARCH_URL + state.show);
//         // setapiData([])
//         setfilterapi(res.data)
//       }
//       catch (err) {
//         console.log(err)
//       }
//     };
//     filteredProduct();
//   }, [state.show])




//   // form.addEventListener('submit', (e) => {
//   //   e.preventDefault()
//   //   const searchTerm = search.value
//   //   if (searchTerm && searchTerm !== '') {
//   //     // getMovies(SEARCH_API + searchTerm)
//   //   }
//   // })




//   return (
//     <>
//       <header>
//         <form id="form">
//           <input type="search" id="search" className='search' placeholder='search' value={state.value} onChange={(e) => handleChange(e)} />
//           <button type="submit" onClick={(e) => submit(e)}>
//             <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
//               <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" />
//             </svg>
//           </button>
//         </form>
//       </header>
//       <main id="main">

//         {
//           state.show && filterapi.results != null ?
//             filterapi
//               ?
//               filterapi.results.map((apiObj, key) => {
//                 // console.log("🚀 ~ file: App.js ~ line 53 ~ apiData.results.map ~ apiObj", apiObj.backdrop_path)
//                 // apiData.slice(0, 10).map((apiObj, key) => {
//                 return (
//                   <div className="movie">
//                     <img src={Image_path + apiObj.backdrop_path}
//                       alt="" />
//                     <div className="movie-info">
//                       <h3>{apiObj.original_title}</h3>
//                       <span className='green'>{apiObj.vote_average}</span>
//                     </div>
//                     <div className="overview">
//                       <h3>overview</h3>
//                       {apiObj.overview}
//                     </div>
//                   </div>
//                 )
//               })
//               :
//               <h1>
//                 data is comming
//               </h1>
//             :
//             apiData
//               ?
//               apiData.results.map((apiObj, key) => {
//                 // console.log("🚀 ~ file: App.js ~ line 53 ~ apiData.results.map ~ apiObj", apiObj.backdrop_path)
//                 // apiData.slice(0, 10).map((apiObj, key) => {
//                 return (
//                   <div className="movie">
//                     <img src={Image_path + apiObj.backdrop_path}
//                       alt="" />
//                     <div className="movie-info">
//                       <h3>{apiObj.original_title}</h3>
//                       <span className='green'>{apiObj.vote_average}</span>
//                     </div>
//                     <div className="overview">
//                       <h3>overview</h3>
//                       {apiObj.overview}
//                     </div>
//                   </div>
//                 )
//               })
//               :
//               <h1>
//                 data is comming
//               </h1>
//         }



//       </main>
//     </>
//   )
// }

// export default App;
import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome'
import IconOcticons from 'react-native-vector-icons/Octicons'

const BottomNavigation = () => {
    return (
        <ScrollView>
            <View style={styles.bottom}>
                <View style={{ flexDirection: "column", alignItems: "center" }}>
                    <IconOcticons name="home" style={{ fontSize: 32, color: "#5956E9" }} />
                    <Text style={{ color: "#5956E9" }}>Home</Text>
                </View>
                <View style={{ flexDirection: "column", alignItems: "center" }}>
                    <IconOcticons name="heart" style={{ fontSize: 32 }} />
                    <Text>Favorite</Text>
                </View>
                <View style={{ flexDirection: "column", alignItems: "center" }}>
                    <IconOcticons name="bell" style={{ fontSize: 32 }} />
                    <Text>Notification</Text>
                </View>
                <View style={{ flexDirection: "column", alignItems: "center" }}>
                    <Icon name="user-o" style={{ fontSize: 32 }} />
                    <Text>User</Text>
                </View>
            </View>

        </ScrollView>
    )
}

const styles = StyleSheet.create({
    bottom: {
        position: 'absolute',
        bottom: 12,
        paddingTop: 12,
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: 'space-around',
        width: "100%",
        borderTopWidth: 4,
        borderTopColor: "#5956E9"
      },
      center: {
        flexDirection: "column",
        justifyContent: "center",
        // alignItems: "center"
    
      }
})

export default BottomNavigation;
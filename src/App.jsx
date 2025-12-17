
import './App.css'
import Header from './components/Header'
import PostForm from './components/PostForm'
import PostList from './components/PostList'

function App() {

  return (
    <>
      <div id="appContainer" class="min-h-screen">
            {/* <!-- Header --> */}
            <Header />
            <div class="content-container">
                {/* <!-- Create Post Form --> */} 
                <PostForm />
                {/* <!-- Scheduled Posts --> */}
                <PostList />
               
            </div>
        </div>

        <script src="script.js"></script>
    </>
  )
}

export default App

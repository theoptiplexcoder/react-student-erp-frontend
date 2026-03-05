import React from 'react'
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom'
import  Lohith  from '../pages/Lohith'
import  Yashwanth  from '../pages/yashwanth'

function router() {
  return (
    <div>
        <Router>
            <div>
                <nav>
                    <Link to="/lohith">Lohith</Link>
                    <Link to="/yashwanth">Yashwanth</Link>
                </nav>
            <Routes>
                <Route path="/lohith" element={<Lohith/>} />
                <Route path="/yashwanth" element={<Yashwanth/>} />
            </Routes>
            </div>
        </Router>

    </div>
  )
}

export default router;
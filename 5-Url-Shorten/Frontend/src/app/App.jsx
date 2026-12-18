import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'

const App = () => {
  const dummyUrls = [
    {
      _id: "1",
      originalUrl: "https://www.amazon.in/s?k=dancing+cactus&i=toys&s=exact-aware-popularity-rank&ds=v1%3Ab%2BSw44ZvzhORklnWYW%2F09u9IzkAIAkk8r5Zql%2Fs3nso&_encoding=UTF8&_encoding=UTF8&content-id=amzn1.sym.b8899ac9-602c-49de-a4d4-9b889f6889d0&crid=3MRAAI2ZAPWM6&pd_rd_r=8b0cb029-bb54-4c28-81f6-f2b616a1e8f4&pd_rd_w=hBCOq&pd_rd_wg=wDI9d&pf_rd_p=b8899ac9-602c-49de-a4d4-9b889f6889d0&pf_rd_r=9FP1P0DKH9QT8JXZ5G0V&qid=1779019626&sprefix=dancing+cact%2Ctoys%2C280&ref=pd_hp_d_r_atf_unk",
      shortCode: "IUSJDF",
      clicks: 9
    },
    {
      _id: "2",
      originalUrl: "https://www.amazon.in/s?k=dancing+cactus&i=toys&s=exact-aware-popularity-rank&ds=v1%3Ab%2BSw44ZvzhORklnWYW%2F09u9IzkAIAkk8r5Zql%2Fs3nso&_encoding=UTF8&_encoding=UTF8&content-id=amzn1.sym.b8899ac9-602c-49de-a4d4-9b889f6889d0&crid=3MRAAI2ZAPWM6&pd_rd_r=8b0cb029-bb54-4c28-81f6-f2b616a1e8f4&pd_rd_w=hBCOq&pd_rd_wg=wDI9d&pf_rd_p=b8899ac9-602c-49de-a4d4-9b889f6889d0&pf_rd_r=9FP1P0DKH9QT8JXZ5G0V&qid=1779019626&sprefix=dancing+cact%2Ctoys%2C280&ref=pd_hp_d_r_atf_unk",
      shortCode: "IUSJDF",
      clicks: 5
    },
    {
      _id: "3",
      originalUrl: "https://www.amazon.in/s?k=dancing+cactus&i=toys&s=exact-aware-popularity-rank&ds=v1%3Ab%2BSw44ZvzhORklnWYW%2F09u9IzkAIAkk8r5Zql%2Fs3nso&_encoding=UTF8&_encoding=UTF8&content-id=amzn1.sym.b8899ac9-602c-49de-a4d4-9b889f6889d0&crid=3MRAAI2ZAPWM6&pd_rd_r=8b0cb029-bb54-4c28-81f6-f2b616a1e8f4&pd_rd_w=hBCOq&pd_rd_wg=wDI9d&pf_rd_p=b8899ac9-602c-49de-a4d4-9b889f6889d0&pf_rd_r=9FP1P0DKH9QT8JXZ5G0V&qid=1779019626&sprefix=dancing+cact%2Ctoys%2C280&ref=pd_hp_d_r_atf_unk",
      shortCode: "IUSJDF",
      clicks: 4
    },
  ]

  // const [urls, setUrls] = useState(dummyUrls)
  const [urls, setUrls] = useState([])
  const [inputValue, setInputValue] = useState("")
  const [currentUrl, setCurrentUrl] = useState(null)

  const createShortUrl = async () => {
    const response = await axios.post('http://localhost:5173/api/url/', {
      url: inputValue
    })

    setCurrentUrl({
      originalUrl: response.data.data.originalUrl,
      shortCode: response.data.data.shortCode
    })

    fetchUrls()
  }

  const fetchUrls = async () => {
    const response = await axios.get('http://localhost:5173/api/url/')

    setUrls(response.data.data.urls)
  }

  const deleteUrl = async (id) => {
    await axios.delete(`http://localhost:5173/api/url/${id}`)

    fetchUrls()
  }

  useEffect(() => {
    fetchUrls()
  }, [])

  return (
    <main className='flex flex-col gap-4 p-10'>
      <div className='w-full flex p-3 gap-4 max-w-5xl'>
        <input type="text" placeholder='Enter long url.' value={inputValue} onChange={(e) => setInputValue(e.target.value)} className='border rounded p-3 w-full' />
        <button onClick={createShortUrl} className='rounded p-3 bg-orange-500 cursor-pointer text-white'>Shorten</button>
      </div>
      <div className="w-full p-3 max-w-5xl">
        <p className='border rounded p-3 w-full'>
          {
            currentUrl && `http://localhost:3000/${currentUrl.shortCode}`
          }
        </p>
      </div>
      <div className="w-full p-3 max-w-5xl">
        {
          urls.map(url => {
            return (
              <div className='flex gap-4 mb-3 justify-evenly items-center w-full'>
                <a href={`http://localhost:3000/${url.shortCode}`} target='_blank' >{url.shortCode}</a>
                <p className="truncate max-w-2xl">{url.originalUrl}</p>
                <p>{url.clicks}</p>
                <div className='flex gap-2'>
                  <p className='rounded p-2 bg-yellow-500 text-white'>Copy</p>
                  <p onClick={() => deleteUrl(url._id)} className='rounded cursor-pointer p-2 bg-yellow-500 text-white'>Delete</p>
                </div>
              </div>
            )
          })
        }
      </div>
    </main>
  )
}

export default App

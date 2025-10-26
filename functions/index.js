// functions/index.js
// 2.1: map firebase-functions onRequest
import { onRequest } from 'firebase-functions/v2/https'
// 2.2: admin SDK for Firestore
import * as admin from 'firebase-admin'
// 2.3: CORS
import cors from 'cors'

admin.initializeApp()
const db = admin.firestore()
const corsHandler = cors({ origin: true }) // allow all origins for demo

// 2.4: function name: countBooks
export const countBooks = onRequest(async (req, res) => {
  // 2.3: use cors to wrap the handler (avoids typical CORS errors)
  await new Promise(resolve => corsHandler(req, res, resolve))
  try { // 2.6: try/catch
    // 2.5: read the "books" collection and return a count
    const snap = await db.collection('books').count().get()
    const count = snap.data().count ?? 0
    res.status(200).json({ count })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'internal', message: String(err) })
  }
})

import { createStore, applyMiddleware } from "redux"
import { composeWithDevTools } from "@redux-devtools/extension"

/* ================= ACTIONS ================= */

const increment = () => ({
  type: "INCREMENT"
})

const decrement = () => ({
  type: "DECREMENT"
})

/* ================= REDUCER ================= */

const initialState = {
  count: 0
}

const counterReducer = (state = initialState, action) => {
  switch (action.type) {
    case "INCREMENT":
      return { ...state, count: state.count + 1 }

    case "DECREMENT":
      return { ...state, count: state.count - 1 }

    default:
      return state
  }
}

/* ================= MIDDLEWARE ================= */

const loggerMiddleware = store => next => action => {
  console.log("Dispatching:", action)
  const result = next(action)
  console.log("Next State:", store.getState())
  return result
}

/* ================= STORE ================= */

const store = createStore(
  counterReducer,
  composeWithDevTools(
    applyMiddleware(loggerMiddleware)
  )
)

/* ================= SUBSCRIBE ================= */

store.subscribe(() => {
  console.log("State changed:", store.getState())
})

/* ================= DISPATCH ================= */

store.dispatch(increment())
store.dispatch(increment())
store.dispatch(decrement())
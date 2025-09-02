import * as redux from "redux";

// import counter reducer function here
import { timerReducer } from "./redux/reducers/timerReducer";
import { counterReducer } from "./redux/reducers/counterReducer";
import { combineReducers } from "redux";
// combine the reducer functions here

// add the root reducer function to store here
const result=combineReducers({
    timer:timerReducer,
    counter:counterReducer
})
export const store = redux.createStore(result);

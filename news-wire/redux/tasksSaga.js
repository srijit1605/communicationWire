import { call, put, takeLatest } from 'redux-saga/effects';
import { 
  fetchTasksStart,
  fetchTasksSuccess,
  fetchTasksFailure,
  fetchRSSTasksStart,
  fetchRSSTasksSuccess,
  fetchRSSTasksFailure, 
  fetchAllTasksSuccess,
  fetchAllTasksFailure,
  fetchAllTasksStart
} from './tasksSlice'; // Ensure the path is correct
import axios from 'axios';

// API URL
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

function* fetchTasks() {
  try {
    const response = yield call(axios.get, `${API_URL}/tasks`);
    yield put(fetchTasksSuccess(response.data));
  } catch (error) {
    yield put(fetchTasksFailure(error.message));
  }
}

function* fetchRSSTasks(action) {
  try {
    const response = yield call(axios.get, `${API_URL}/fetch_feed/${action.payload}`);
    yield put(fetchRSSTasksSuccess(response.data));
  } catch (error) {
    yield put(fetchRSSTasksFailure(error.message));
  }
}
function* fetchAllTasks() {
  try {
    const response = yield call(axios.get, `${API_URL}/job-result`);
    yield put(fetchAllTasksSuccess(response.data));
  } catch (error) {
    yield put(fetchAllTasksFailure(error.message));
  }
}


export default function* tasksSaga() {
  yield takeLatest(fetchTasksStart.type, fetchTasks);
  yield takeLatest(fetchRSSTasksStart.type, fetchRSSTasks);
  yield takeLatest(fetchAllTasksStart.type, fetchAllTasks);
}

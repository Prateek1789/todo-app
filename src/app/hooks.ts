import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "./store";

// Typed Hooks to use
export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
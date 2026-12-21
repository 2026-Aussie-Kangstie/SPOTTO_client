import {
  BottomSheetTextInput,
  TouchableOpacity as SheetTouchableOpacity,
} from "@gorhom/bottom-sheet";
import { Platform, Pressable, TextInput } from "react-native";

export const SheetTouchable =
  Platform.OS === "web" ? Pressable : SheetTouchableOpacity;

export const SheetTextInput =
  Platform.OS === "web" ? TextInput : BottomSheetTextInput;

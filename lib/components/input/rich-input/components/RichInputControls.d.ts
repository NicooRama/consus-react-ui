import { EditorState } from "draft-js";
interface Props {
    editorState: EditorState;
    onToggleBlockType: (blockType: any) => void;
    onToggleInlineStyle: (inlineStyle: any) => void;
    [props: string]: any;
}
export declare const RichInputControls: ({ editorState, onToggleBlockType, onToggleInlineStyle, ...props }: Props) => import("@emotion/react/jsx-runtime").JSX.Element;
export {};

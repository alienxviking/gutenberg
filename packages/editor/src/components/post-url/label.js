import { useSelect } from '@wordpress/data';
import { filterURLForDisplay, safeDecodeURIComponent } from '@wordpress/url';
import { store as editorStore } from '../../store';
import { deprecateInspectorComponent } from '../../utils/deprecate-inspector-component';

/**
 * Represents a label component for a post URL.
 *
 * @return {React.ReactNode} The PostURLLabel component.
 *
 * @deprecated since 7.3. The editor inspector is built with DataForm and no longer uses it. Use the Fields API instead.
 */
export default function PostURLLabel() {
	deprecateInspectorComponent( 'wp.editor.PostURLLabel' );
	return usePostURLLabel();
}

/**
 * Custom hook to get the label for the post URL.
 *
 * @return {string} The filtered and decoded post URL label.
 *
 * @deprecated since 7.3. The editor inspector is built with DataForm and no longer uses it. Use the Fields API instead.
 */
export function usePostURLLabel() {
	deprecateInspectorComponent( 'wp.editor.usePostURLLabel' );
	const postLink = useSelect(
		( select ) => select( editorStore ).getPermalink(),
		[]
	);
	return filterURLForDisplay( safeDecodeURIComponent( postLink ) );
}

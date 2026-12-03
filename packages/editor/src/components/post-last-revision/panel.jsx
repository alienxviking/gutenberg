import { PanelBody } from '@wordpress/components';
import PostLastRevision from './';
import PostLastRevisionCheck from './check';
import { deprecateInspectorComponent } from '../../utils/deprecate-inspector-component';

/**
 * Renders the panel for displaying the last revision of a post.
 *
 * @return {React.ReactNode} The rendered component.
 *
 * @deprecated since 7.3. The editor inspector is built with DataForm and no longer uses it. Use the Fields API instead.
 */
function PostLastRevisionPanel() {
	deprecateInspectorComponent( 'wp.editor.PostLastRevisionPanel' );
	return (
		<PostLastRevisionCheck>
			<PanelBody className="editor-post-last-revision__panel">
				<PostLastRevision />
			</PanelBody>
		</PostLastRevisionCheck>
	);
}

export default PostLastRevisionPanel;

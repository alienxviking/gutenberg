import { usePostTemplatePanelMode } from './hooks';
import ClassicThemeControl from './classic-theme';
import BlockThemeControl from './block-theme';
import { deprecateInspectorComponent } from '../../utils/deprecate-inspector-component';

/**
 * Displays the template controls based on the current editor settings and user permissions.
 *
 * @return {React.ReactNode} The rendered PostTemplatePanel component.
 *
 * @deprecated since 7.3. The editor inspector is built with DataForm and no longer uses it. Use the Fields API instead.
 */
export default function PostTemplatePanel() {
	deprecateInspectorComponent( 'wp.editor.PostTemplatePanel' );
	const mode = usePostTemplatePanelMode();
	if ( mode === 'classic' ) {
		return <ClassicThemeControl />;
	}
	if ( mode === 'block-theme' ) {
		return <BlockThemeControl />;
	}
	return null;
}

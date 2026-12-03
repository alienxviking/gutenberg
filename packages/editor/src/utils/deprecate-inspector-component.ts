import deprecated from '@wordpress/deprecated';

/**
 * Logs the deprecation of a component from the editor inspector that was
 * replaced when the inspector moved to DataForm.
 *
 * @param feature The component's global name, e.g. `wp.editor.PostURLPanel`.
 */
export function deprecateInspectorComponent( feature: string ) {
	deprecated( feature, {
		since: '7.3',
		alternative: 'the Fields API',
		hint: 'The editor inspector is built with DataForm and no longer uses it.',
		link: 'https://make.wordpress.org/core/2026/11/24/the-editor-inspector-is-now-built-with-dataform/',
	} );
}

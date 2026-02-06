import { registerBlockType } from '@wordpress/blocks';
import './style.scss';
import Edit from './edit';
import Save from './save';
import metadata from './block.json';

// Register using full metadata so supports (e.g. align) apply in editor.
registerBlockType(metadata, {
	edit: Edit,
	save: Save,
});

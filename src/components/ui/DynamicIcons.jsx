import * as FaIcons from 'react-icons/fa';
import * as FaIcons6 from 'react-icons/fa6';
import * as Md from 'react-icons/md';
import * as Bs from 'react-icons/bs';

const DynamicIcons = (icon) => {
    const getIconComponent = (iconName) => {        
        const libraries = { ...FaIcons, ...FaIcons6,...Md, ...Bs};
        const IconComponent = libraries[iconName];
        
        if (IconComponent) {
            return <IconComponent />;
        }
        
        return <FaIcons.FaCircle />;
    };

    return getIconComponent(icon);
}

export default DynamicIcons;
import Sidebarwrapper from '@/components/shared/sidebar/sidebarwrapper'
import React from 'react'

type Props = React.PropsWithChildren<{}>

const Layout = ({children}: Props) => {
  return (
    <Sidebarwrapper>{children}</Sidebarwrapper>
  )
}

export default Layout
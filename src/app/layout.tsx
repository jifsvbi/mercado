"use client";

import { 
  Box, 
  Drawer, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemText, 
  AppBar, 
  Toolbar, 
  Typography 
} from "@mui/material";

const drawerWidth = 240;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Box sx={{ display: "flex", minHeight: "100vh", flexDirection: "column" }}>
          {/* AppBar (Header) */}
          <AppBar position="fixed" sx={{ zIndex: 1201 }}>
            <Toolbar>
              <Typography variant="h6" noWrap>
                Meu App
              </Typography>
            </Toolbar>
          </AppBar>

          {/* Sidebar */}
          <Drawer
            variant="permanent"
            sx={{
              width: drawerWidth,
              flexShrink: 0,
              [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box" },
            }}
          >
            <Toolbar />
            <List>
              {["Home", "Perfil", "Configurações"].map((text) => (
                <ListItem key={text} disablePadding>
                  <ListItemButton>
                    <ListItemText primary={text} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Drawer>

          {/* Conteúdo principal */}
          <Box
            component="main"
            sx={{
              flexGrow: 1,
              p: 3,
              ml: `${drawerWidth}px`,
              mt: "64px", // altura do AppBar
            }}
          >
            {children}
          </Box>

          {/* Footer */}
          <Box
            component="footer"
            sx={{
              p: 2,
              backgroundColor: "primary.main",
              color: "white",
              textAlign: "center",
              mt: "auto",
            }}
          >
            <Typography variant="body2">
              © {new Date().getFullYear()} Meu App - Todos os direitos reservados
            </Typography>
          </Box>
        </Box>
      </body>
    </html>
  );
}